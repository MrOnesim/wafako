"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Users } from "lucide-react";

type User = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: string;
  createdAt: string;
};

export default function AdminUsersPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user || session.user.role !== "admin") {
      router.push("/connexion");
      return;
    }
    fetch("/api/users")
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) setUsers(data.users || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [session, router]);

  if (loading) return <div className="text-cream/60">Chargement…</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-cream mb-2">Gestion des clients</h2>
        <p className="text-cream/60 text-sm">Consultez la liste des comptes clients WA FÀ-KÒ.</p>
      </div>

      <div className="bg-night/40 border border-cream/10 rounded-[2rem] p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-cream/10 text-left">
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Nom</th>
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">E-mail</th>
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Téléphone</th>
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Rôle</th>
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Inscrit le</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-cream/5 last:border-0">
                <td className="py-4 text-cream/70 font-semibold">{user.name}</td>
                <td className="py-4 text-cream/70">{user.email}</td>
                <td className="py-4 text-cream/70">{user.phone || "—"}</td>
                <td className="py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    user.role === "admin" ? "bg-gold/10 text-gold border border-gold/30" : "bg-cream/10 text-cream border border-cream/20"
                  }`}>
                    {user.role === "admin" ? "Administrateur" : "Client"}
                  </span>
                </td>
                <td className="py-4 text-cream/50 text-xs">{new Date(user.createdAt).toLocaleDateString("fr-FR")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && (
        <div className="text-center py-20 text-cream/60">
          <div className="mb-4 text-gold"><Users size={48} strokeWidth={1.2} /></div>
          <h3 className="font-display text-xl font-semibold text-cream">Aucun client</h3>
          <p className="text-sm mt-2">Les comptes clients apparaissent ici dès qu’un utilisateur s’inscrit.</p>
        </div>
      )}
    </div>
  );
}
