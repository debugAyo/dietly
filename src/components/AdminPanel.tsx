import React, { useEffect, useState } from 'react';
import {
  Users,
  Trash2,
  RotateCcw,
  Pencil,
  Check,
  X,
  Loader2,
  AlertCircle,
  MessageSquare,
  BookmarkCheck,
  Shield,
  RefreshCw,
  Search,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { UserRole } from '../types';

interface AdminUserRow {
  id: string;
  username: string | null;
  full_name: string | null;
  surname: string | null;
  email: string | null;
  role: UserRole;
  health_goal: string | null;
  location: string | null;
  household_size: number;
  onboarding_completed: boolean;
  created_at: string;
  chat_count: number;
  recipe_count: number;
}

interface AdminPanelProps {
  currentAdminId?: string;
  isDark?: boolean;
}

const ROLE_LABELS: Record<UserRole, string> = {
  user: 'Member',
  nutritionist: 'Nutritionist',
  admin: 'Admin',
};

export const AdminPanel: React.FC<AdminPanelProps> = ({ currentAdminId, isDark = false }) => {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<{
    full_name: string;
    username: string;
    role: UserRole;
    health_goal: string;
    location: string;
  }>({ full_name: '', username: '', role: 'user', health_goal: 'diabetes', location: 'Lagos' });
  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState('');

  const loadUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const { data, error: rpcError } = await supabase.rpc('admin_get_users_with_stats');
      if (rpcError) {
        setError(
          rpcError.message.includes('Could not find the function')
            ? 'Run supabase/migration_v4_household_and_admin.sql in Supabase SQL Editor to enable full admin management & chat stats.'
            : rpcError.message
        );
        return;
      }
      setUsers((data || []) as AdminUserRow[]);
    } catch (err: any) {
      setError(err?.message || 'Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const totalChats = users.reduce((sum, u) => sum + Number(u.chat_count || 0), 0);
  const totalRecipes = users.reduce((sum, u) => sum + Number(u.recipe_count || 0), 0);
  const adminCount = users.filter((u) => u.role === 'admin').length;

  const filteredUsers = users.filter((u) => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      (u.full_name || '').toLowerCase().includes(q) ||
      (u.username || '').toLowerCase().includes(q) ||
      (u.email || '').toLowerCase().includes(q)
    );
  });

  const handleQuickRoleChange = async (u: AdminUserRow, nextRole: UserRole) => {
    if (nextRole === u.role) return;
    if (u.id === currentAdminId && nextRole !== 'admin') {
      setError('You cannot remove your own admin role.');
      return;
    }
    const label = u.full_name || u.email || 'this user';
    if (
      nextRole === 'admin' &&
      !confirm(`Promote ${label} to ADMIN? They will get full access to manage all accounts and unlimited Dr. Nkechi chats.`)
    ) {
      return;
    }

    setBusyId(u.id);
    setError('');
    setStatusMsg('');
    try {
      // Prefer the dedicated RPC; fall back to direct profiles update if v6 migration hasn't been run yet
      const { error: rpcError } = await supabase.rpc('admin_set_user_role', {
        target_user_id: u.id,
        new_role: nextRole,
      });

      if (rpcError) {
        if (rpcError.message.includes('Could not find the function')) {
          const { error: fallbackErr } = await supabase
            .from('profiles')
            .update({ role: nextRole, updated_at: new Date().toISOString() })
            .eq('id', u.id);
          if (fallbackErr) {
            setError(fallbackErr.message);
            return;
          }
        } else {
          setError(rpcError.message);
          return;
        }
      }

      setStatusMsg(`Updated ${label} to ${ROLE_LABELS[nextRole]}.`);
      await loadUsers();
    } finally {
      setBusyId(null);
    }
  };

  const startEdit = (u: AdminUserRow) => {
    setEditingId(u.id);
    setEditDraft({
      full_name: u.full_name || '',
      username: u.username || '',
      role: u.role,
      health_goal: u.health_goal || 'diabetes',
      location: u.location || 'Lagos',
    });
  };

  const saveEdit = async (id: string) => {
    setBusyId(id);
    setError('');
    setStatusMsg('');
    try {
      const { error: updError } = await supabase
        .from('profiles')
        .update({
          full_name: editDraft.full_name.trim(),
          surname: editDraft.full_name.trim().split(/\s+/).slice(-1)[0] || '',
          username: editDraft.username.trim().replace(/^@/, '') || null,
          role: editDraft.role,
          health_goal: editDraft.health_goal,
          location: editDraft.location.trim() || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id);

      if (updError) {
        setError(updError.message);
        return;
      }
      setEditingId(null);
      setStatusMsg('Account updated.');
      await loadUsers();
    } finally {
      setBusyId(null);
    }
  };

  const handleResetUser = async (u: AdminUserRow) => {
    if (!confirm(`Reset ${u.full_name || u.email}'s chats, saved recipes, pantry, and welcome tour?`)) {
      return;
    }
    setBusyId(u.id);
    setError('');
    setStatusMsg('');
    try {
      const { error: rpcError } = await supabase.rpc('admin_reset_user', {
        target_user_id: u.id,
      });
      if (rpcError) {
        setError(rpcError.message);
        return;
      }
      setStatusMsg(`Reset ${u.full_name || u.email}.`);
      await loadUsers();
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteUser = async (u: AdminUserRow) => {
    if (u.id === currentAdminId) {
      setError('You cannot delete your own admin account.');
      return;
    }
    if (!confirm(`PERMANENTLY delete ${u.full_name || u.email}'s account and all data?`)) {
      return;
    }
    setBusyId(u.id);
    setError('');
    setStatusMsg('');
    try {
      const { error: rpcError } = await supabase.rpc('admin_delete_user', {
        target_user_id: u.id,
      });
      if (rpcError) {
        setError(rpcError.message);
        return;
      }
      setStatusMsg(`Deleted ${u.full_name || u.email}.`);
      await loadUsers();
    } finally {
      setBusyId(null);
    }
  };

  const cardClass = isDark
    ? 'bg-slate-900 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';
  const inputClass = isDark
    ? 'bg-slate-800 border-slate-700 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';

  return (
    <div className={`rounded-3xl border shadow-lg p-6 space-y-6 ${cardClass}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-500" />
            <span>Admin Section — Users & Roles</span>
          </h2>
          <p className={`text-xs mt-0.5 ${mutedText}`}>
            Promote anyone to Admin or Nutritionist, edit details, reset data, or delete accounts.
          </p>
        </div>
        <button
          type="button"
          onClick={loadUsers}
          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <p className={`text-xs flex items-center gap-1.5 ${mutedText}`}>
            <Users className="w-3.5 h-3.5 text-emerald-500" /> Accounts
          </p>
          <p className="text-2xl font-extrabold mt-1">{users.length}</p>
        </div>
        <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <p className={`text-xs flex items-center gap-1.5 ${mutedText}`}>
            <Shield className="w-3.5 h-3.5 text-emerald-500" /> Admins
          </p>
          <p className="text-2xl font-extrabold mt-1">{adminCount}</p>
        </div>
        <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <p className={`text-xs flex items-center gap-1.5 ${mutedText}`}>
            <MessageSquare className="w-3.5 h-3.5 text-emerald-500" /> Bot Chats
          </p>
          <p className="text-2xl font-extrabold mt-1">{totalChats}</p>
        </div>
        <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <p className={`text-xs flex items-center gap-1.5 ${mutedText}`}>
            <BookmarkCheck className="w-3.5 h-3.5 text-emerald-500" /> Recipes
          </p>
          <p className="text-2xl font-extrabold mt-1">{totalRecipes}</p>
        </div>
      </div>

      {/* Search & Role Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, @username, or email..."
            className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs focus:outline-none focus:border-emerald-600 ${inputClass}`}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'admin', 'nutritionist', 'user'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                roleFilter === r
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : `${inputClass} hover:border-emerald-400`
              }`}
            >
              {r === 'all' ? 'All' : ROLE_LABELS[r]}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
      {statusMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
          {statusMsg}
        </div>
      )}

      {loading ? (
        <div className="py-10 flex items-center justify-center gap-2 text-xs text-slate-500">
          <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
          <span>Loading accounts...</span>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className={`border-b ${isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                <th className="py-2.5 pr-3">User</th>
                <th className="py-2.5 px-3">Role (Quick Switch)</th>
                <th className="py-2.5 px-3">Goal</th>
                <th className="py-2.5 px-3 text-center">Chats</th>
                <th className="py-2.5 px-3 text-center">Recipes</th>
                <th className="py-2.5 pl-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isDark ? 'divide-slate-800' : 'divide-slate-100'}`}>
              {filteredUsers.map((u) => {
                const isEditing = editingId === u.id;
                const isBusy = busyId === u.id;
                const isSelf = u.id === currentAdminId;
                return (
                  <tr key={u.id} className="align-middle">
                    <td className="py-3 pr-3">
                      {isEditing ? (
                        <div className="space-y-1">
                          <input
                            value={editDraft.full_name}
                            onChange={(e) => setEditDraft((d) => ({ ...d, full_name: e.target.value }))}
                            className={`px-2 py-1 rounded-lg border text-xs w-40 ${inputClass}`}
                            placeholder="Full name"
                          />
                          <input
                            value={editDraft.username}
                            onChange={(e) => setEditDraft((d) => ({ ...d, username: e.target.value }))}
                            className={`px-2 py-1 rounded-lg border text-xs w-40 ${inputClass}`}
                            placeholder="Username"
                          />
                        </div>
                      ) : (
                        <div>
                          <p className="font-bold flex items-center gap-1.5">
                            <span>{u.full_name || 'Unnamed'}</span>
                            {isSelf && (
                              <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded bg-emerald-100 text-emerald-800">
                                You
                              </span>
                            )}
                          </p>
                          <p className={`text-[11px] ${mutedText}`}>
                            {u.username ? `@${u.username} · ` : ''}
                            {u.email}
                          </p>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <select
                        value={isEditing ? editDraft.role : u.role}
                        disabled={isBusy || isSelf}
                        onChange={(e) => {
                          const next = e.target.value as UserRole;
                          if (isEditing) {
                            setEditDraft((d) => ({ ...d, role: next }));
                          } else {
                            handleQuickRoleChange(u, next);
                          }
                        }}
                        className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                          (isEditing ? editDraft.role : u.role) === 'admin'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : (isEditing ? editDraft.role : u.role) === 'nutritionist'
                            ? 'bg-teal-50 text-teal-800 border-teal-200'
                            : inputClass
                        }`}
                      >
                        <option value="user" className="text-slate-900 bg-white">Member</option>
                        <option value="nutritionist" className="text-slate-900 bg-white">Nutritionist</option>
                        <option value="admin" className="text-slate-900 bg-white">Admin</option>
                      </select>
                    </td>
                    <td className="py-3 px-3 capitalize">
                      {isEditing ? (
                        <select
                          value={editDraft.health_goal}
                          onChange={(e) => setEditDraft((d) => ({ ...d, health_goal: e.target.value }))}
                          className={`px-2 py-1 rounded-lg border text-xs ${inputClass}`}
                        >
                          <option value="diabetes">diabetes</option>
                          <option value="weight">weight</option>
                          <option value="heart">heart</option>
                          <option value="wellness">wellness</option>
                        </select>
                      ) : (
                        u.health_goal || 'diabetes'
                      )}
                    </td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-emerald-600">
                      {Number(u.chat_count || 0)}
                    </td>
                    <td className="py-3 px-3 text-center font-mono font-bold">
                      {Number(u.recipe_count || 0)}
                    </td>
                    <td className="py-3 pl-3">
                      <div className="flex items-center justify-end gap-1.5">
                        {isEditing ? (
                          <>
                            <button
                              type="button"
                              onClick={() => saveEdit(u.id)}
                              disabled={isBusy}
                              className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                              title="Save"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="p-1.5 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300"
                              title="Cancel"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => startEdit(u)}
                              disabled={isBusy}
                              className="p-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-emerald-100 hover:text-emerald-700"
                              title="Edit account"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleResetUser(u)}
                              disabled={isBusy}
                              className="p-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100"
                              title="Reset user chats, pantry & onboarding"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                            {!isSelf && (
                              <button
                                type="button"
                                onClick={() => handleDeleteUser(u)}
                                disabled={isBusy}
                                className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                                title="Delete account"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={6} className={`py-8 text-center text-xs ${mutedText}`}>
                    No accounts match your search/filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
