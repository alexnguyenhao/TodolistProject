import { Trash2, Circle, CircleDot, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useUpdateTodo, useDeleteTodo } from "@/hooks/useTodos";

export default function TodoItem({ todo }) {
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();

  const handleToggleStatus = () => {
    const statusOrder = ["pending", "in-progress", "completed"];
    const currentIndex = statusOrder.indexOf(todo.status);
    const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length];

    updateTodo.mutate({ id: todo._id, status: nextStatus });
  };

  const handleDelete = () => {
    if (confirm("Bạn có chắc muốn xóa công việc này?")) {
      deleteTodo.mutate(todo._id);
    }
  };

  const getStatusIcon = () => {
    switch (todo.status) {
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case "in-progress":
        return <CircleDot className="h-5 w-5 text-blue-600" />;
      default:
        return <Circle className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusBadge = () => {
    switch (todo.status) {
      case "completed":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            Hoàn thành
          </Badge>
        );
      case "in-progress":
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
            Đang làm
          </Badge>
        );
      default:
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            Chờ xử lý
          </Badge>
        );
    }
  };

  const getPriorityBadge = () => {
    switch (todo.priority) {
      case "high":
        return <Badge variant="destructive">Cao</Badge>;
      case "medium":
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
            Trung bình
          </Badge>
        );
      default:
        return <Badge variant="outline">Thấp</Badge>;
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <button
            onClick={handleToggleStatus}
            className="mt-1 hover:scale-110 transition-transform"
            disabled={updateTodo.isPending}
          >
            {getStatusIcon()}
          </button>

          <div className="flex-1 min-w-0">
            <h3
              className={`font-medium text-lg mb-1 ${
                todo.status === "completed"
                  ? "line-through text-muted-foreground"
                  : ""
              }`}
            >
              {todo.title}
            </h3>

            {todo.description && (
              <p className="text-sm text-muted-foreground mb-2">
                {todo.description}
              </p>
            )}

            <div className="flex flex-wrap gap-2">
              {getStatusBadge()}
              {getPriorityBadge()}
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            disabled={deleteTodo.isPending}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
