import { useState } from "react";
import Navbar from "@/components/Navbar";
import CreateTodoForm from "@/components/CreateTodoForm";
import FilterBar from "@/components/FilterBar";
import TodoList from "@/components/TodoList";
import { useTodos } from "@/hooks/useTodos";

export default function DashboardPage() {
  const [filter, setFilter] = useState({});
  const { data: todos, isLoading, error } = useTodos(filter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Quản lý công việc</h1>
            <p className="text-muted-foreground">
              Tổ chức và theo dõi công việc của bạn một cách hiệu quả
            </p>
          </div>

          <CreateTodoForm />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Danh sách công việc</h2>
              <FilterBar filter={filter} setFilter={setFilter} />
            </div>

            <TodoList todos={todos} isLoading={isLoading} error={error} />
          </div>
        </div>
      </main>
    </div>
  );
}
