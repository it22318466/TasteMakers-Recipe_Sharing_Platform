import { useEffect, useState } from "react";
import {
  Box,
  Heading,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Button,
  Spinner,
  useToast,
  Center,
} from "@chakra-ui/react";
import { usersApi } from "../services/api";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await usersApi.getAll();
      setUsers(res.data.data || res.data);
    } catch (err) {
      console.error(err);
      toast({ title: "Failed to load users", status: "error", duration: 3000 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleRole = async (user) => {
    const nextRole = user.role === "admin" ? "user" : "admin";
    try {
      await usersApi.updateRole(user.id, nextRole);
      toast({
        title: `Role updated to ${nextRole}`,
        status: "success",
        duration: 2000,
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
      toast({
        title: "Failed to update role",
        status: "error",
        duration: 3000,
      });
    }
  };

  if (loading) {
    return (
      <Center py={20}>
        <Spinner size="xl" />
      </Center>
    );
  }

  return (
    <Box maxW="6xl" mx="auto" py={8} px={4}>
      <Heading mb={6}>Admin: Manage Users</Heading>

      <Table variant="simple">
        <Thead>
          <Tr>
            <Th>ID</Th>
            <Th>Username</Th>
            <Th>Email</Th>
            <Th>Role</Th>
            <Th>Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {users.map((u) => (
            <Tr key={u.id}>
              <Td>{u.id}</Td>
              <Td>{u.username}</Td>
              <Td>{u.email}</Td>
              <Td>{u.role}</Td>
              <Td>
                <Button size="sm" onClick={() => toggleRole(u)}>
                  {u.role === "admin" ? "Demote to user" : "Promote to admin"}
                </Button>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  );
}
