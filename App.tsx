/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  Users, 
  LayoutDashboard, 
  BookOpen, 
  LogOut, 
  Bell,
  Search,
  Plus,
  Send,
  MoreVertical,
  TrendingUp,
  Award
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { cn } from './lib/utils';
import { User, Project, Role, Announcement, Task, Message } from './types';
import { INITIAL_USERS, INITIAL_PROJECTS, INITIAL_ANNOUNCEMENTS } from './constants';

// --- Authentication UI ---

interface AuthProps {
  onLogin: (user: User) => void;
  onRegister: (user: User) => void;
  users: User[];
}

const Auth: React.FC<AuthProps> = ({ onLogin, onRegister, users }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('STUDENT');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isRegistering) {
      if (!name || !email || !password) {
        setError('All fields are required');
        return;
      }
      if (users.find(u => u.email === email)) {
        setError('An account with this email already exists');
        return;
      }
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        password,
        name,
        role,
        gradeLevel: role === 'STUDENT' ? 'S4' : undefined,
      };
      onRegister(newUser);
    } else {
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        setError('Invalid email or password');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdfcf0] p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl border border-emerald-50"
      >
        <div className="text-center mb-10">
          <div className="inline-block p-4 bg-emerald-100 rounded-2xl mb-4 shadow-sm">
            <BookOpen className="w-10 h-10 text-emerald-700" />
          </div>
          <h1 className="text-4xl font-extrabold text-emerald-900 tracking-tight">SSLS</h1>
          <p className="text-emerald-500 mt-2 font-semibold italic text-sm">Smart Secondary Learning System</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <AnimatePresence mode="wait">
            {isRegistering && (
              <motion.div
                key="register-fields"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-5 overflow-hidden"
              >
                <div>
                  <label className="block text-xs font-bold text-emerald-700 uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-5 py-4 bg-emerald-50 border border-emerald-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all font-medium"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-emerald-700 uppercase tracking-widest mb-2">Assign My Role</label>
                  <select 
                    value={role}
                    onChange={(e) => setRole(e.target.value as Role)}
                    className="w-full px-5 py-4 bg-emerald-50 border border-emerald-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all font-bold text-emerald-800"
                  >
                    <option value="STUDENT">Student</option>
                    <option value="TEACHER">Teacher</option>
                    <option value="DOS">Director of Studies</option>
                    <option value="HEADMASTER">Headmaster</option>
                  </select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="block text-xs font-bold text-emerald-700 uppercase tracking-widest mb-2">Personal Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 bg-emerald-50 border border-emerald-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all font-medium"
              placeholder="name@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-emerald-700 uppercase tracking-widest mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-emerald-50 border border-emerald-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all font-medium"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-rose-500 text-sm font-bold text-center bg-rose-50 p-3 rounded-xl border border-rose-100"
            >
              {error}
            </motion.p>
          )}

          <button 
            type="submit"
            className="w-full py-5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-2xl font-black text-lg shadow-xl transition-all active:scale-[0.98]"
          >
            {isRegistering ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
            }}
            className="text-emerald-700 font-bold hover:text-emerald-900 underline underline-offset-4 decoration-amber-400 decoration-2 transition-all"
          >
            {isRegistering ? 'Already have an account? Sign In' : 'Need an account? Create one'}
          </button>
        </div>

        <div className="mt-12 text-center pt-8 border-t border-emerald-50">
          <p className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.3em] leading-relaxed">
            Developed by<br/>
            <span className="text-emerald-900 text-xs font-extrabold">Umucyo Chris Amadou</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

// --- Dashboard Components ---

const Sidebar: React.FC<{ 
  user: User; 
  activeTab: string; 
  setActiveTab: (t: string) => void;
  onLogout: () => void;
}> = ({ user, activeTab, setActiveTab, onLogout }) => {
  const tabs = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: BookOpen },
    { id: 'tasks', label: 'Tasks (Student)', icon: CheckCircle2 },
    { id: 'chat', label: 'Chat (Group)', icon: MessageSquare },
    { id: 'analytics', label: 'Analytics (Admin)', icon: BarChart3 },
  ];

  return (
    <div className="w-72 bg-emerald-900 text-white flex flex-col h-screen sticky top-0 overflow-hidden">
      <div className="p-8 border-b border-emerald-800">
        <div className="flex items-center gap-3">
          <div className="bg-amber-400 p-2 rounded-lg">
            <BookOpen className="text-emerald-900 w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">SSLS</h2>
        </div>
        <p className="text-emerald-400 text-xs mt-1 font-medium italic opacity-70">S4-S6 Excellence</p>
      </div>

      <nav className="flex-1 p-6 space-y-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "w-full flex items-center gap-4 px-5 py-4 rounded-xl font-semibold transition-all",
              activeTab === tab.id 
                ? "bg-amber-400 text-emerald-950 shadow-lg" 
                : "text-emerald-200 hover:bg-emerald-800"
            )}
          >
            <tab.icon className="w-5 h-5 flex-shrink-0" />
            <span className="truncate">{tab.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-8 border-t border-emerald-800 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center text-emerald-900 font-bold">
            {user.name.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <p className="font-bold truncate text-sm">{user.name}</p>
            <p className="text-emerald-400 text-[10px] font-bold uppercase tracking-wider">{user.role}</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-5 py-3 hover:bg-rose-900/30 text-rose-300 rounded-xl transition-all font-bold text-sm border border-rose-900/30"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>

        <div className="pt-4 text-center">
          <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-[0.2em]">Developed by</p>
          <p className="text-[9px] text-amber-400 font-medium">Umucyo Chris Amadou</p>
        </div>
      </div>
    </div>
  );
};

// --- Sub-components for Dashboards ---

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={cn("bg-white border border-emerald-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow", className)}
  >
    {children}
  </motion.div>
);

const ProgressBar: React.FC<{ value: number; color?: string }> = ({ value, color = "bg-emerald-600" }) => (
  <div className="w-full h-2.5 bg-emerald-50 rounded-full overflow-hidden">
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: `${value}%` }} 
      className={cn("h-full rounded-full transition-all duration-1000 origin-left", color)} 
    />
  </div>
);

// --- Student Dashboard ---

const StudentView: React.FC<{ user: User; projects: Project[] }> = ({ user, projects }) => {
  const userProject = projects.find(p => p.groupMembers.includes(user.id)) || projects[0];

  if (!userProject) {
    return (
      <div className="space-y-8">
        <h1 className="text-3xl font-bold text-emerald-900">My Dashboard</h1>
        <Card className="text-center py-12">
          <Users className="w-12 h-12 text-emerald-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-emerald-800">No Active Project</h2>
          <p className="text-emerald-600 mt-2">You haven't been assigned to a project group yet.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-emerald-900">Welcome, {user.name}</h1>
          <p className="text-emerald-600 font-medium mt-1">Class {user.gradeLevel} • Project Participant</p>
        </div>
        <div className="flex gap-4">
          <Card className="p-4 flex items-center gap-3 bg-emerald-50 border-emerald-200">
            <div className="p-2 bg-emerald-600 rounded-lg">
              <Clock className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-emerald-600">Days Left</p>
              <p className="text-lg font-bold text-emerald-900">12</p>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Project Card */}
        <Card className="lg:col-span-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4">
            <div className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold uppercase tracking-wider">
              {userProject.status}
            </div>
          </div>
          <h2 className="text-2xl font-bold text-emerald-900 mb-2 truncate pr-20">{userProject.title}</h2>
          <p className="text-emerald-600 text-sm leading-relaxed mb-8">{userProject.description}</p>
          
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-bold text-emerald-800">Overall Progress</span>
              <span className="text-sm font-bold text-emerald-600">{userProject.progress}%</span>
            </div>
            <ProgressBar value={userProject.progress} />
            
            <div className="flex items-center gap-6 pt-4 border-t border-emerald-50">
              <div className="flex -space-x-3">
                {userProject.groupMembers.map((id, i) => (
                  <div key={id} className="w-10 h-10 rounded-full bg-emerald-800 border-4 border-white flex items-center justify-center text-white text-xs font-bold" title={`Member ${id}`}>
                    {id}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs text-emerald-500 font-bold uppercase tracking-wider">Team Members</p>
                <p className="text-sm font-bold text-emerald-900">{userProject.groupMembers.length} Students</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Task Summary */}
        <Card className="flex flex-col">
          <h3 className="font-bold text-emerald-900 mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Task Tracker
          </h3>
          <div className="space-y-4 flex-1">
            {userProject.tasks.slice(0, 3).map(task => (
              <div key={task.id} className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-emerald-900">{task.title}</p>
                  <p className={cn(
                    "text-[10px] font-bold uppercase tracking-wider",
                    task.status === 'Completed' ? "text-emerald-600" : "text-amber-600"
                  )}>
                    {task.status}
                  </p>
                </div>
                {task.status === 'Completed' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-amber-300 border-t-amber-600 animate-spin" />
                )}
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 border-2 border-emerald-100 text-emerald-700 rounded-xl text-sm font-bold hover:bg-emerald-50 transition-colors">
            View All Tasks
          </button>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chat Preview */}
        <Card>
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-emerald-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-600" />
              Internal Group Chat
            </h3>
            <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded">2 New</span>
          </div>
          <div className="space-y-4 h-64 overflow-y-auto mb-4 pr-2">
            {userProject.messages.map(msg => (
              <div key={msg.id} className={cn("flex flex-col", msg.senderId === user.id ? "items-end" : "items-start")}>
                <div className={cn(
                  "max-w-[80%] p-4 rounded-2xl relative",
                  msg.senderId === user.id 
                    ? "bg-emerald-800 text-white rounded-tr-none" 
                    : "bg-emerald-50 text-emerald-900 rounded-tl-none"
                )}>
                  <p className="text-xs font-bold opacity-70 mb-1">{msg.senderName}</p>
                  <p className="text-sm font-medium">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="relative mt-auto">
            <input 
              type="text" 
              placeholder="Type your message..."
              className="w-full px-5 py-4 bg-emerald-50 border border-emerald-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-400 font-medium pr-14"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-emerald-800 text-white p-2 rounded-xl">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </Card>

        {/* Feedback Hub */}
        <Card>
          <h3 className="font-bold text-emerald-900 mb-6 flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600" />
            Feedback Hub
          </h3>
          <div className="space-y-6">
            {userProject.feedbacks.length > 0 ? (
              userProject.feedbacks.map(f => (
                <div key={f.id} className="border-l-4 border-amber-400 pl-6 space-y-2">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-bold text-emerald-900">{f.authorName}</p>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div 
                          key={i} 
                          className={cn("w-2 h-2 rounded-full", i < (f.rating || 0) ? "bg-amber-400" : "bg-emerald-100")} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-emerald-600 font-medium italic">"{f.comment}"</p>
                  <p className="text-[10px] text-emerald-400 font-bold uppercase">{new Date(f.timestamp).toLocaleDateString()}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Clock className="w-8 h-8 text-emerald-200 mx-auto mb-3" />
                <p className="text-emerald-500 font-medium">Waiting for teacher review</p>
              </div>
            )}
            
            {userProject.grade && (
              <div className="mt-8 p-6 bg-amber-50 border-2 border-amber-100 rounded-2xl text-center">
                <p className="text-xs uppercase font-bold text-amber-700 tracking-widest mb-1">Final Project Grade</p>
                <p className="text-5xl font-black text-amber-500">{userProject.grade}</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

// --- Teacher Dashboard ---

const TeacherView: React.FC<{ user: User; projects: Project[] }> = ({ user, projects }) => {
  const classProjects = projects.filter(p => p.gradeLevel === 'S4'); // Simplified filter

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-emerald-900">Teacher Dashboard</h1>
          <p className="text-emerald-600 font-medium mt-1">Class Monitor • S4 & S5 Science</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-4 bg-emerald-800 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all">
          <Plus className="w-5 h-5" />
          Assign New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-emerald-800 text-white">
          <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-2">Total Groups</p>
          <p className="text-4xl font-bold">12</p>
          <div className="mt-6 flex items-center gap-2 text-emerald-300 text-xs font-bold">
            <TrendingUp className="w-4 h-4" />
            <span>8 Active • 4 Review</span>
          </div>
        </Card>
        <Card>
          <p className="text-emerald-500 text-xs font-bold uppercase tracking-widest mb-2">Average Progress</p>
          <p className="text-4xl font-bold text-emerald-900">72%</p>
          <div className="mt-4">
            <ProgressBar value={72} color="bg-amber-400" />
          </div>
        </Card>
        <Card>
          <p className="text-emerald-500 text-xs font-bold uppercase tracking-widest mb-2">Submissions Ready</p>
          <p className="text-4xl font-bold text-emerald-900">5</p>
          <p className="mt-6 text-emerald-600 text-xs font-bold">Awaiting assessment</p>
        </Card>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-bold text-emerald-900">Class Progress Monitor</h3>
          <div className="flex gap-2">
            <span className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold cursor-pointer">S4 Alpha</span>
            <span className="px-4 py-2 bg-white border border-emerald-100 text-emerald-400 rounded-xl text-xs font-bold cursor-pointer hover:bg-emerald-50">S4 Beta</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-emerald-50 text-[10px] font-black tracking-widest uppercase text-emerald-400">
                <th className="pb-4">Group Project</th>
                <th className="pb-4">Status</th>
                <th className="pb-4">Progress</th>
                <th className="pb-4">Members</th>
                <th className="pb-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-50">
              {projects.map(p => (
                <tr key={p.id} className="group hover:bg-emerald-50/50 transition-colors">
                  <td className="py-6 pr-4">
                    <p className="font-bold text-emerald-900 group-hover:text-emerald-700 transition-colors">{p.title}</p>
                    <p className="text-xs text-emerald-500 font-medium">ID: {p.id}</p>
                  </td>
                  <td className="py-6">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      p.status === 'Active' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                    )}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-6 w-48">
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <ProgressBar value={p.progress} color={p.progress > 80 ? "bg-emerald-500" : "bg-amber-400"} />
                      </div>
                      <span className="text-xs font-bold text-emerald-800">{p.progress}%</span>
                    </div>
                  </td>
                  <td className="py-6">
                    <div className="flex -space-x-2">
                      {p.groupMembers.map(id => (
                        <div key={id} className="w-8 h-8 rounded-full bg-emerald-100 border-2 border-white flex items-center justify-center text-emerald-700 text-[10px] font-bold">
                          {id}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="py-6">
                    <button className="p-2 hover:bg-emerald-100 rounded-lg text-emerald-400 hover:text-emerald-700 transition-all">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

// --- DOS & Headmaster Analytics ---

const AdminView: React.FC<{ user: User; projects: Project[] }> = ({ user, projects }) => {
  const data = [
    { name: 'S4', progress: 65, projects: 10 },
    { name: 'S5', progress: 82, projects: 8 },
    { name: 'S6', progress: 45, projects: 12 },
  ];

  const pieData = [
    { name: 'Completed', value: 30 },
    { name: 'Active', value: 55 },
    { name: 'Draft', value: 15 },
  ];

  const COLORS = ['#059669', '#FBBF24', '#6EE7B7'];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-emerald-900">{user.role === 'HEADMASTER' ? 'Strategic Overview' : 'Director of Studies'}</h1>
          <p className="text-emerald-600 font-medium mt-1">Holistic Academic Performance Monitor</p>
        </div>
        <div className="flex gap-4">
          <button className="p-3 bg-white border border-emerald-100 rounded-xl text-emerald-700 hover:bg-emerald-50 transition-all shadow-sm">
            <Bell className="w-5 h-5" />
          </button>
          <button className="px-6 py-3 bg-emerald-800 text-white rounded-xl font-bold shadow-lg hover:bg-emerald-900 transition-all">
            Broadcast Announcement
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Projects', value: '30', icon: BookOpen, color: 'text-emerald-600' },
          { label: 'Students Engaged', value: '124', icon: Users, color: 'text-amber-500' },
          { label: 'Completion Rate', value: '42%', icon: CheckCircle2, color: 'text-blue-500' },
          { label: 'Average Score', value: 'B+', icon: Award, color: 'text-purple-500' }
        ].map((stat, i) => (
          <Card key={i} className="flex items-center gap-5">
            <div className={cn("p-4 rounded-2xl bg-emerald-50", stat.color.replace('text', 'text-emerald'))}>
              <stat.icon className={cn("w-6 h-6", stat.color)} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-1">{stat.label}</p>
              <p className="text-2xl font-black text-emerald-900">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="h-[450px] flex flex-col">
          <h3 className="text-lg font-bold text-emerald-900 mb-8 px-2">Completion Rates by Level</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ecfdf5" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#34d399', fontWeight: 'bold' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#34d399', fontWeight: 'bold' }} 
                />
                <Tooltip 
                  cursor={{ fill: '#f0fdf4' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="progress" fill="#fbbf24" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="h-[450px] flex flex-col overflow-hidden">
          <h3 className="text-lg font-bold text-emerald-900 mb-8 px-2">Project Status Distribution</h3>
          <div className="flex-1 flex items-center justify-center relative min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-4xl font-black text-emerald-900">30</span>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Total</span>
            </div>
          </div>
          <div className="flex justify-center gap-6 pb-6 pt-2">
            {pieData.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-xs font-bold text-emerald-800">{d.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-bold text-emerald-900 mb-6 flex items-center gap-2">
          <Users className="w-5 h-5 text-emerald-600" />
          Cross-Leve Project Overview
        </h3>
        <div className="space-y-4">
          {projects.map(p => (
            <div key={p.id} className="p-5 flex items-center justify-between border border-emerald-50 rounded-2xl hover:border-amber-200 transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700 font-black">
                  {p.gradeLevel}
                </div>
                <div>
                  <p className="font-bold text-emerald-900">{p.title}</p>
                  <p className="text-xs text-emerald-500 font-medium">Head Author: Student 1</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="hidden md:block">
                  <p className="text-[10px] font-black text-emerald-300 uppercase tracking-widest mb-1">Health</p>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(v => (
                       <div key={v} className={cn("w-3 h-1 rounded-full", v <= 4 ? "bg-emerald-400" : "bg-emerald-100")} />
                    ))}
                  </div>
                </div>
                <span className="text-sm font-black text-emerald-900">{p.progress}%</span>
                <ChevronRight className="w-5 h-5 text-emerald-200" />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

// --- Main App Logic ---

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load users from localStorage
    const savedUsers = localStorage.getItem('ssls_all_users');
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      localStorage.setItem('ssls_all_users', JSON.stringify(INITIAL_USERS));
    }

    // Load active session
    const savedUser = localStorage.getItem('ssls_active_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('ssls_active_user', JSON.stringify(user));
  };

  const handleRegister = (newUser: User) => {
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('ssls_all_users', JSON.stringify(updatedUsers));
    handleLogin(newUser);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('ssls_active_user');
    setActiveTab('dashboard');
  };

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-emerald-900 gap-6">
        <BookOpen className="w-12 h-12 text-amber-400 animate-bounce" />
        <p className="text-white font-bold tracking-[0.2em] uppercase text-sm animate-pulse">Initializing SSLS...</p>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <Auth 
        users={users} 
        onLogin={handleLogin} 
        onRegister={handleRegister} 
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-[#fdfcf0]">
      <Sidebar 
        user={currentUser} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
      />
      
      <main className="flex-1 p-10 overflow-y-auto max-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'dashboard' && (
              <div className="space-y-20">
                <section>
                  <div className="mb-6 inline-block px-4 py-1 bg-emerald-100 text-emerald-800 rounded-full text-[10px] font-black uppercase tracking-widest">
                    Feature Showcase: Student Perspective
                  </div>
                  <StudentView user={currentUser} projects={projects} />
                </section>
                
                <section className="pt-12 border-t border-emerald-100">
                  <div className="mb-6 inline-block px-4 py-1 bg-amber-100 text-amber-800 rounded-full text-[10px] font-black uppercase tracking-widest">
                    Feature Showcase: Teacher Perspective
                  </div>
                  <TeacherView user={currentUser} projects={projects} />
                </section>

                <section className="pt-12 border-t border-emerald-100">
                  <div className="mb-6 inline-block px-4 py-1 bg-blue-100 text-blue-800 rounded-full text-[10px] font-black uppercase tracking-widest">
                    Feature Showcase: DOS/Headmaster Perspective
                  </div>
                  <AdminView user={currentUser} projects={projects} />
                </section>
              </div>
            )}
            
            {activeTab === 'projects' && (
              <div className="space-y-8">
                 <h1 className="text-3xl font-bold text-emerald-900">Project Archive</h1>
                 <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                   {projects.map(p => (
                     <Card key={p.id} className="relative cursor-pointer border-2 hover:border-amber-400">
                        <div className="mb-4 flex justify-between">
                          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Level {p.gradeLevel}</span>
                          <span className={cn("text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded", p.status === 'Active' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700")}>{p.status}</span>
                        </div>
                        <h3 className="font-bold text-lg text-emerald-900 mb-2 truncate">{p.title}</h3>
                        <p className="text-xs text-emerald-600 line-clamp-2 h-8">{p.description}</p>
                        <div className="mt-6 pt-6 border-t border-emerald-50 flex justify-between items-center">
                          <div className="text-emerald-800 font-black text-lg">{p.progress}%</div>
                          <button className="text-xs font-bold text-emerald-600 hover:text-emerald-900">View Details →</button>
                        </div>
                     </Card>
                   ))}
                 </div>
              </div>
            )}

            {activeTab === 'tasks' && <StudentView user={currentUser} projects={projects} />}
            {activeTab === 'chat' && <StudentView user={currentUser} projects={projects} />}
            {activeTab === 'analytics' && <AdminView user={currentUser} projects={projects} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
