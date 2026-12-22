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

export const AdminPanel: React.FC<AdminPanelProps> = ({ currentAdminId, isDark = false }) => {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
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
            <span>Admin User & Role Management</span>
          </h2>
          <p className={`text-xs mt-0.5 ${mutedText}`}>
            View all registered accounts, total Dr. Nkechi chats, edit details, reset, or delete users.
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
      <div className="grid grid-cols-3 gap-3">
        <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <p className={`text-xs flex items-center gap-1.5 ${mutedText}`}>
            <Users className="w-3.5 h-3.5 text-emerald-500" /> Accounts
          </p>
          <p className="text-2xl font-extrabold mt-1">{users.length}</p>
        </div>
        <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <p className={`text-xs flex items-center gap-1.5 ${mutedText}`}>
            <MessageSquare className="w-3.5 h-3.5 text-emerald-500" /> Total Bot Chats
          </p>
          <p className="text-2xl font-extrabold mt-1">{totalChats}</p>
        </div>
        <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <p className={`text-xs flex items-center gap-1.5 ${mutedText}`}>
            <BookmarkCheck className="w-3.5 h-3.5 text-emerald-500" /> Saved Recipes
          </p>
          <p className="text-2xl font-extrabold mt-1">{totalRecipes}</p>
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
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Goal</th>
                <th className="py-2.5 px-3 text-center">Chats</th>
                <th className="py-2.5 px-3 text-center">Recipes</th>
                <th className="py-2.5 pl-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isDark ? 'divide-slate-800' : 'divide-slate-100'}`}>
              {users.map((u) => {
                const isEditing = editingId === u.id;
                const isBusy = busyId === u.id;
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
                          <p className="font-bold">{u.full_name || 'Unnamed'}</p>
                          <p className={`text-[11px] ${mutedText}`}>
                            {u.username ? `@${u.username} · ` : ''}
                            {u.email}
                          </p>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      {isEditing ? (
                        <select
                          value={editDraft.role}
                          onChange={(e) => setEditDraft((d) => ({ ...d, role: e.target.value as UserRole }))}
                          className={`px-2 py-1 rounded-lg border text-xs ${inputClass}`}
                        >
                          <option value="user">user</option>
                          <option value="nutritionist">nutritionist</option>
                          <option value="admin">admin</option>
                        </select>
                      ) : (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            u.role === 'admin'
                              ? 'bg-emerald-600 text-white'
                              : u.role === 'nutritionist'
                              ? 'bg-teal-100 text-teal-800'
                              : isDark
                              ? 'bg-slate-800 text-slate-300'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {u.role}
                        </span>
                      )}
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
                            {u.id !== currentAdminId && (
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
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
