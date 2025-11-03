import { useState } from "react";
import UserForm from "@/components/UserForm";
import UserList from "@/components/UserList";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const Mange_user = () => {
  const [showForm, setShowForm] = useState(false);
  const [users, setUsers] = useState([
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      phone: "+1 234 567 8900",
      role: "customer" as const,
    },
    {
      id: "2",
      name: "Admin User",
      email: "admin@example.com",
      phone: "+1 234 567 8901",
      role: "admin" as const,
    },
  ]);

  const handleAddUser = (user: any) => {
    const newUser = {
      id: Date.now().toString(),
      ...user,
    };
    setUsers([...users, newUser]);
    setShowForm(false);
  };

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Manage Users</h2>
          <p className="text-muted-foreground">Add and manage system users</p>
        </div>
        
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="h-4 w-4 mr-2" />
          {showForm ? "Hide Form" : "Add User"}
        </Button>
      </div>

      {showForm && <UserForm onSubmit={handleAddUser} />}

      <UserList
        users={users}
        onDelete={handleDeleteUser}
        onEdit={(user) => console.log("Edit", user)}
      />
    </div>
  );
};

export default Mange_user;
