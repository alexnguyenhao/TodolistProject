import { Button } from "@/components/ui/button";

export default function FilterBar({ filter, setFilter }) {
  const filters = [
    { value: {}, label: "Tất cả", variant: "outline" },
    { value: { status: "pending" }, label: "Chờ xử lý", variant: "outline" },
    { value: { status: "in-progress" }, label: "Đang làm", variant: "outline" },
    { value: { status: "completed" }, label: "Hoàn thành", variant: "outline" },
  ];

  const isActive = (filterValue) => {
    return JSON.stringify(filter) === JSON.stringify(filterValue);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((item, index) => (
        <Button
          key={index}
          variant={isActive(item.value) ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter(item.value)}
        >
          {item.label}
        </Button>
      ))}
    </div>
  );
}
