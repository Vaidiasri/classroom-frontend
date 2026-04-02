import { CreateButton } from "@/components/refine-ui/buttons/create"
import { DataTable } from "@/components/refine-ui/data-table/data-table"
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb"
import { ListView } from "@/components/refine-ui/views/list-view"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DEPARTMENTS_OPTIONS } from "@/constant"
import { Subject } from "@/types"
import { useTable } from "@refinedev/react-table"
import { ColumnDef } from "@tanstack/react-table"
import { Search } from "lucide-react"
import { useMemo, useState, useEffect, useRef } from "react"

const SubjectLists = () => {
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedDepartment, setSelectedDepartment] = useState("all")

    const columns = useMemo<ColumnDef<Subject>[]>(
        () => [
            {
                id: "id",
                accessorKey: "id",
                header: () => <p className="column-title ml-2">ID</p>,
                cell: ({ getValue }) => <Badge variant="outline">{getValue<number>()}</Badge>,
                size: 80,
            },
            {
                id: "name",
                accessorKey: "name",
                header: () => <p className="column-title ml-2">Name</p>,
                cell: ({ getValue }) => <span className="font-medium">{getValue<string>()}</span>,
            },
            {
                id: "department",
                accessorKey: "department",
                header: () => <p className="column-title ml-2">Department</p>,
                cell: ({ getValue }) => <Badge>{getValue<string>()}</Badge>,
            },
            {
                id: "description",
                accessorKey: "description",
                header: () => <p className="column-title ml-2">Description</p>,
                cell: ({ getValue }) => (
                    <span className="text-muted-foreground truncate block max-w-[300px]">
                        {getValue<string>()}
                    </span>
                ),
            },
        ],
        []
    )

    const subjectTable = useTable<Subject>({
        columns,
        refineCoreProps: {
            resource: "subjects",
            pagination: { pageSize: 10, mode: "server" },
        },
    })

    const { setFilters } = subjectTable.refineCore

    // Debounce search to avoid API call per keystroke
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    useEffect(() => {
        const applyFilters = (nameValue: string | undefined) => {
            setFilters([
                {
                    field: "name",
                    operator: "contains",
                    value: nameValue,
                },
                {
                    field: "department",
                    operator: "eq",
                    value: selectedDepartment === "all" ? undefined : selectedDepartment,
                },
            ])
        }

        if (debounceRef.current) {
            clearTimeout(debounceRef.current)
        }

        debounceRef.current = setTimeout(() => {
            applyFilters(searchQuery || undefined)
        }, 300)

        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current)
            }
        }
    }, [searchQuery, selectedDepartment, setFilters])

    return (
        <ListView>
            <div className="flex items-center gap-2 mb-4">
                <Breadcrumb />
            </div>
            <h1 className="page-title mb-2">Subjects</h1>
            <div className="intro-row mb-6">
                <p className="text-muted-foreground">Manage your classroom subjects, departments, and descriptions.</p>
                <div className="actions-row flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">
                    <div className="search-field relative w-full sm:w-80">
                        <Search className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by name"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-10 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                            <SelectTrigger className="w-[200px]">
                                <SelectValue placeholder="Filter by department" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Departments</SelectItem>
                                {DEPARTMENTS_OPTIONS.map((department) => (
                                    <SelectItem key={department.value} value={department.value}>
                                        {department.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <CreateButton />
                    </div>
                </div>
            </div>
            <DataTable table={subjectTable} />
        </ListView>
    )
}

export default SubjectLists