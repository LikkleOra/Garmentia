import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Package, Clock, ChevronRight } from "lucide-react";

const MOCK_ORDERS = [
  { id: "DF-7281", type: "Jeans", date: "Dec 12, 2025", deadline: "Dec 28, 2025", status: "In Progress" },
  { id: "DF-7102", type: "Jacket", date: "Nov 28, 2025", deadline: "Dec 15, 2025", status: "Completed" },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-secondary/10 pt-20 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-display font-bold">My Orders</h1>
            <p className="text-muted-foreground">Track your custom pieces and history.</p>
          </div>
          <Link href="/order">
            <Button data-testid="button-new-order">New Order</Button>
          </Link>
        </header>

        <div className="grid gap-6">
          {MOCK_ORDERS.map((order) => (
            <Card key={order.id} className="p-6 hover:shadow-lg transition-shadow border-none group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{order.type} <span className="text-muted-foreground font-normal ml-2">#{order.id}</span></h3>
                    <p className="text-sm text-muted-foreground">Ordered on {order.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-right hidden sm:block">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-1 justify-end">
                      <Clock className="w-3.5 h-3.5" /> Est. Completion
                    </div>
                    <p className="font-medium">{order.deadline}</p>
                  </div>
                  
                  <Badge className={`px-4 py-1.5 rounded-full ${
                    order.status === 'Completed' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 
                    'bg-blue-100 text-blue-700 hover:bg-blue-100'
                  }`}>
                    {order.status}
                  </Badge>

                  <Button variant="ghost" size="icon" className="group-hover:bg-primary group-hover:text-primary-foreground">
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          {MOCK_ORDERS.length === 0 && (
            <Card className="p-20 text-center border-dashed border-2">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">No orders yet</h3>
              <p className="text-muted-foreground mb-8">Ready to start your first bespoke piece?</p>
              <Link href="/order">
                <Button>Place Your First Order</Button>
              </Link>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}