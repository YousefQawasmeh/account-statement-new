import React, { useEffect, useState } from "react";
import { Box, Button, TextField, Typography, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import apiClient from "../../apis/apiClient";
import { useAuthStore } from "../../store/useAuthStore.ts";

const TenantsPage: React.FC = () => {
  const employee = useAuthStore((state) => state.employee);
  const [tenants, setTenants] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const load = async () => {
    const res = await apiClient.get("/tenants");
    setTenants(res.data);
  };
  useEffect(() => { load().catch(() => {}); }, []);

  if (employee?.role !== "admin" || (employee?.tenantId ?? 1) !== 1) {
    return <Box sx={{ mt: 5, textAlign: "center" }}><Typography variant="h6" color="error">ليس لديك الصلاحية للوصول إلى هذه الصفحة.</Typography></Box>;
  }

  const create = async () => {
    try {
      await apiClient.post("/tenants", { name, username, password });
      setMsg("تم إنشاء المحل");
      setName(""); setUsername(""); setPassword("");
      load();
    } catch {
      setMsg("صار خطأ، تأكد من البيانات");
    }
  };

  return (
    <Box sx={{ m: "20px", width: "90%" }}>
      <Typography variant="h5">إدارة المحلات</Typography>
      <Box sx={{ display: "flex", gap: 2, my: 3, flexWrap: "wrap" }}>
        <TextField label="اسم المحل" value={name} onChange={(e) => setName(e.target.value)} />
        <TextField label="اسم مستخدم الأدمن" value={username} onChange={(e) => setUsername(e.target.value)} />
        <TextField label="كلمة المرور" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button variant="contained" onClick={create}>إنشاء محل</Button>
      </Box>
      {msg && <Typography>{msg}</Typography>}
      <Table>
        <TableHead><TableRow><TableCell>الرقم</TableCell><TableCell>الاسم</TableCell><TableCell>الحالة</TableCell></TableRow></TableHead>
        <TableBody>
          {tenants.map((t) => (
            <TableRow key={t.id}><TableCell>{t.id}</TableCell><TableCell>{t.name}</TableCell><TableCell>{t.active ? "نشط" : "موقوف"}</TableCell></TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};

export default TenantsPage;
