import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useResume } from '../context/ResumeContext';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Plus, Edit, Trash2, Copy, FileText, LogOut, User as UserIcon, Search, Layout } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const { setResumeData } = useResume();
    const [resumes, setResumes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [resumeToDelete, setResumeToDelete] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchResumes();
    }, []);

    const fetchResumes = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/resumes', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setResumes(res.data);
        } catch (err) {
            console.error('Failed to fetch resumes');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateNew = () => {
        setResumeData({
            title: 'Untitled Resume',
            template: 'atlantic-blue',
            personalInfo: { fullName: '', title: '', email: '', phone: '', location: '', summary: '' },
            education: [],
            experience: [],
            skills: { list: [], categories: [] },
            languages: [],
            projects: [],
            certifications: [],
            customSections: []
        });
        navigate('/builder');
    };

    const handleEdit = (resume) => {
        setResumeData(resume);
        navigate(`/builder/${resume._id}`);
    };

    const confirmDelete = (id) => {
        setResumeToDelete(id);
        setDeleteModalOpen(true);
    };

    const handleDelete = async () => {
        setDeleteModalOpen(false);
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/resumes/${resumeToDelete}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setResumes(resumes.filter(r => r._id !== resumeToDelete));
            toast.success('Resume deleted successfully');
        } catch (err) {
            toast.error('Failed to delete resume');
        }
    };

    const handleDuplicate = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post(`http://localhost:5000/api/resumes/${id}/duplicate`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setResumes([...resumes, res.data]);
            toast.success('Resume duplicated');
        } catch (err) {
            toast.error('Failed to duplicate resume');
        }
    };

    const filteredResumes = resumes.filter(r =>
        r.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <nav className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-10 sticky top-0 z-50">
                <div className="flex items-center gap-4 group cursor-pointer" onClick={() => navigate('/dashboard')}>
                    <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">R</div>
                    <span className="font-black text-xl text-gray-900 tracking-tight">ResumeBuilder</span>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-100 shadow-sm">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                            <UserIcon size={14} />
                        </div>
                        <span className="text-xs font-black text-gray-700 uppercase tracking-widest">{user?.name}</span>
                    </div>
                    <button onClick={logout} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all" title="Logout">
                        <LogOut size={20} />
                    </button>
                </div>
            </nav>

            <main className="flex-1 p-10 max-w-7xl mx-auto w-full">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">My Workspace</h1>
                        <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">Create and manage your professional identities</p>
                    </div>
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                            <input
                                type="text"
                                placeholder="Search resumes..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-11 pr-4 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-sm shadow-sm"
                            />
                        </div>
                        <button
                            onClick={handleCreateNew}
                            className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-sm hover:shadow-[0_10px_30px_rgba(37,99,235,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-blue-500/10 whitespace-nowrap"
                        >
                            <Plus size={20} /> Create New
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map(i => <div key={i} className="h-64 bg-gray-200 animate-pulse rounded-[2rem]"></div>)}
                    </div>
                ) : filteredResumes.length === 0 ? (
                    <div className="bg-white rounded-[2.5rem] p-24 flex flex-col items-center border-2 border-dashed border-gray-100 gap-8 shadow-sm">
                        <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center text-blue-300 animate-bounce">
                            <FileText size={44} />
                        </div>
                        <div className="text-center max-w-sm">
                            <h3 className="text-2xl font-black text-gray-900 mb-3 tracking-tight">
                                {searchQuery ? "No results found" : "Your story starts here"}
                            </h3>
                            <p className="text-gray-400 font-medium leading-relaxed">
                                {searchQuery ? `We couldn't find any resumes matching "${searchQuery}"` : "Build a resume that gets you hired by using our high-performance templates."}
                            </p>
                        </div>
                        {!searchQuery && (
                            <button onClick={handleCreateNew} className="text-blue-600 font-black hover:text-indigo-600 transition-colors uppercase tracking-widest text-xs border-b-2 border-blue-600 pb-1">Start building now &rarr;</button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredResumes.map((resume) => (
                            <div key={resume._id} className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all group overflow-hidden relative border-b-4 border-b-transparent hover:border-b-blue-600">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-bl-full -mr-16 -mt-16 group-hover:bg-blue-50 transition-colors duration-500"></div>
                                <div className="flex flex-col gap-6 relative z-10">
                                    <div className="flex justify-between items-start">
                                        <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                            <FileText size={28} />
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 duration-300">
                                            <button onClick={() => handleDuplicate(resume._id)} className="p-3 text-gray-400 hover:text-blue-600 hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-blue-100 transition-all" title="Duplicate"><Copy size={18} /></button>
                                            <button onClick={() => confirmDelete(resume._id)} className="p-3 text-gray-400 hover:text-red-500 hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-red-100 transition-all" title="Delete"><Trash2 size={18} /></button>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-gray-900 group-hover:text-blue-600 transition-colors mb-2 tracking-tight line-clamp-1">{resume.title}</h3>
                                        <div className="flex items-center gap-2">
                                            <span className="px-2 py-1 bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest rounded-md border border-gray-100">{resume.template.replace('-', ' ')}</span>
                                            <span className="text-[10px] text-gray-300 font-bold">•</span>
                                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">A4 PDF</span>
                                        </div>
                                    </div>
                                    <div className="pt-6 border-t border-gray-50 flex items-center justify-between text-[10px] font-black text-gray-400 uppercase tracking-[0.15em]">
                                        <span>Modified: {new Date(resume.updatedAt).toLocaleDateString()}</span>
                                        <button
                                            onClick={() => handleEdit(resume)}
                                            className="flex items-center gap-2 text-blue-600 hover:text-indigo-600 transition-colors group/btn"
                                        >
                                            <Edit size={14} className="group-hover/btn:scale-110 transition-transform" /> Edit
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <footer className="p-10 text-center">
                <p className="text-gray-300 font-bold uppercase tracking-[0.3em] text-[10px]">
                    &copy; 2026 ResumeBuilder AI Systems &bull; High Performance Career Tools
                </p>
            </footer>

            {deleteModalOpen && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] px-4">
                    <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full border border-gray-100 shadow-2xl flex flex-col gap-6 transform scale-100 animate-in fade-in zoom-in duration-200">
                        <div className="flex items-center gap-4 text-gray-900">
                            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500 shrink-0">
                                <Trash2 size={24} />
                            </div>
                            <h3 className="text-xl font-black tracking-tight">Delete Resume?</h3>
                        </div>
                        <p className="text-gray-500 text-sm font-medium leading-relaxed">
                            Are you sure you want to delete this resume? This action cannot be undone and all data will be permanently lost.
                        </p>
                        <div className="flex justify-end gap-3 mt-2">
                            <button 
                                onClick={() => setDeleteModalOpen(false)}
                                className="px-6 py-3 rounded-xl font-bold text-sm bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleDelete}
                                className="px-6 py-3 rounded-xl font-bold text-sm bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20 transition-all active:scale-95"
                            >
                                Delete Forever
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
