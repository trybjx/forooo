import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, Users, Lock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Board } from "@shared/schema";

export default function HomePage() {
  const { data: boards, isLoading } = useQuery<Board[]>({
    queryKey: ['/api/boards'],
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center space-y-3 py-8">
        <h1 className="text-5xl font-bold">
          <span className="text-primary font-mono">/</span>
          <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Foro</span>
          <span className="text-primary font-mono">/</span>
        </h1>
        <p className="text-lg text-muted-foreground font-medium">
          Espacio anónimo para la comunidad juvenil
        </p>
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <span className="font-mono bg-muted px-2 py-1 rounded">Sin registro</span>
          <span className="font-mono bg-muted px-2 py-1 rounded">100% anónimo</span>
          <span className="font-mono bg-muted px-2 py-1 rounded">Libre expresión</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <MessageSquare className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">Anónimo</div>
              <div className="text-sm text-muted-foreground">Publica libremente</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">Comunidad</div>
              <div className="text-sm text-muted-foreground">Conecta con otros</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">Sin registro</div>
              <div className="text-sm text-muted-foreground">Solo participa</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Tablones</h2>
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">
            Cargando tablones...
          </div>
        ) : (
          <div className="grid gap-3">
            {boards?.map((board) => (
              <Link key={board.id} href={`/board/${board.code}`}>
                <Card className="p-4 hover-elevate cursor-pointer border-l-4 border-l-primary/40" data-testid={`card-board-${board.code}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-lg">
                        <span className="text-primary font-mono bg-primary/10 px-2 py-0.5 rounded">/{board.code}/</span>
                        <span className="ml-2">{board.name}</span>
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {board.description}
                      </p>
                    </div>
                    <Button variant="default" data-testid={`button-enter-${board.code}`}>
                      Entrar →
                    </Button>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
