import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export interface Board {
  id: string;
  code: string;
  name: string;
  description: string;
}

interface BoardSelectorProps {
  boards: Board[];
}

export default function BoardSelector({ boards }: BoardSelectorProps) {
  const [location] = useLocation();
  const currentBoard = location.split('/')[2];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      {boards.map((board) => (
        <Link key={board.id} href={`/board/${board.code}`}>
          <Button
            variant={currentBoard === board.code ? "default" : "outline"}
            size="sm"
            data-testid={`link-board-${board.code}`}
            className="whitespace-nowrap"
          >
            /{board.code}/ - {board.name}
          </Button>
        </Link>
      ))}
    </div>
  );
}
