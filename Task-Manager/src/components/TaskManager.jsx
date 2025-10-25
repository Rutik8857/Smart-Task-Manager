

// import React, { useState, useMemo } from 'react';
// import { 
//   ListChecks, 
//   CheckCircle2, 
//   Clock, 
//   AlertTriangle, 
//   Plus, 
//   Archive, 
//   ChevronDown, 
//   ListTodo, 
//   Trash2, 
//   Circle,
//   X,
//   Flag,
//   CalendarDays, // Added for Due Date
//   AlignLeft      // Added for Description
// } from 'lucide-react';

// // --- Header Component (No changes) ---
// const Header = () => (
//   <header className="bg-white border-b border-gray-200">
//     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="flex justify-between items-center h-16">
//         {/* Logo and Title */}
//         <div className="flex items-center gap-3">
//           <div className="bg-blue-600 p-2 rounded-lg">
//             <ListChecks className="w-6 h-6 text-white" />
//           </div>
//           <div>
//             <h1 className="text-xl font-bold text-gray-800">Smart Task Manager</h1>
//             <p className="text-sm text-gray-500">AI-Powered Priority Assistant</p>
//           </div>
//         </div>
        
//         {/* AI Status */}
//         <div className="flex items-center gap-2">
//           <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
//           <span className="text-sm font-medium text-gray-700">AI Assistant Active</span>
//         </div>
//       </div>
//     </div>
//   </header>
// );

// // --- Statistics Card Component (No changes) ---
// const StatCard = ({ title, value, icon, colorClass, bgColorClass }) => {
//   const Icon = icon;
//   return (
//     <div className={`bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center ${bgColorClass}`}>
//       <div>
//         <p className="text-sm font-medium text-gray-500">{title}</p>
//         <p className="text-3xl font-bold text-gray-800">{value}</p>
//       </div>
//       <div className={`p-3 rounded-full ${colorClass} bg-opacity-10`}>
//         <Icon className={`w-6 h-6 ${colorClass}`} />
//       </div>
//     </div>
//   );
// };

// // --- Statistics Section (No changes) ---
// const StatsCards = ({ tasks }) => {
//   const totalTasks = tasks.length;
//   const completedTasks = tasks.filter(task => task.completed).length;
//   const pendingTasks = totalTasks - completedTasks;
//   const highPriorityTasks = tasks.filter(task => !task.completed && task.priority === 'high').length;

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
//       <StatCard 
//         title="Total Tasks" 
//         value={totalTasks} 
//         icon={ListTodo} 
//         colorClass="text-blue-600"
//         bgColorClass="bg-blue-50"
//       />
//       <StatCard 
//         title="Completed" 
//         value={completedTasks} 
//         icon={CheckCircle2} 
//         colorClass="text-green-600"
//         bgColorClass="bg-green-50"
//       />
//       <StatCard 
//         title="Pending" 
//         value={pendingTasks} 
//         icon={Clock} 
//         colorClass="text-yellow-600"
//         bgColorClass="bg-yellow-50"
//       />
//       <StatCard 
//         title="High Priority" 
//         value={highPriorityTasks} 
//         icon={AlertTriangle} 
//         colorClass="text-red-600"
//         bgColorClass="bg-red-50"
//       />
//     </div>
//   );
// };

// // --- Filter Bar Component (Updated with Due Date sort) ---
// const FilterBar = ({ filter, setFilter, setSortBy, onAddTaskClick }) => {
//   const filters = [
//     { id: 'all', name: 'All Tasks', icon: ListTodo },
//     { id: 'pending', name: 'Pending', icon: Clock },
//     { id: 'completed', name: 'Completed', icon: CheckCircle2 },
//   ];

//   return (
//     <div className="flex flex-wrap gap-4 justify-between items-center my-6">
//       {/* Filter Buttons */}
//       <div className="flex items-center gap-2">
//         <span className="text-sm font-medium text-gray-600">Filter:</span>
//         <div className="flex items-center bg-gray-100 p-1 rounded-lg">
//           {filters.map(f => (
//             <button
//               key={f.id}
//               onClick={() => setFilter(f.id)}
//               className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors
//                 ${filter === f.id 
//                   ? 'bg-white text-blue-600 shadow-sm' 
//                   : 'text-gray-600 hover:text-gray-800'
//                 }`}
//             >
//               <f.icon className="w-4 h-4" />
//               <span>{f.name}</span>
//             </button>
//           ))}
//         </div>
//       </div>
      
//       {/* Sort and Add Task */}
//       <div className="flex items-center gap-4">
//         <div className="flex items-center gap-2">
//           <label htmlFor="sort" className="text-sm font-medium text-gray-600">Sort by:</label>
//           <div className="relative">
//             <select 
//               id="sort"
//               onChange={(e) => setSortBy(e.target.value)}
//               className="appearance-none bg-white border border-gray-300 rounded-md pl-3 pr-8 py-1.5 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             >
//               <option value="priority">Priority</option>
//               <option value="dueDate">Due Date</option>
//               <option value="newest">Newest</option>
//               <option value="oldest">Oldest</option>
//             </select>
//             <ChevronDown className="w-4 h-4 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//           </div>
//         </div>
        
//         <button
//           onClick={onAddTaskClick}
//           className="flex items-center gap-1.5 bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm"
//         >
//           <Plus className="w-5 h-5" />
//           <span>Add Task</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// // --- Task Item Component (Updated to show description and due date) ---
// const TaskItem = ({ task, onToggle, onDelete }) => {
//   const priorityClasses = {
//     low: 'bg-green-100 text-green-700',
//     medium: 'bg-yellow-100 text-yellow-700',
//     high: 'bg-red-100 text-red-700',
//   };

//   return (
//     <div className={`bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-start gap-4 transition-all ${task.completed ? 'opacity-60' : ''}`}>
//       <button onClick={() => onToggle(task.id)} className="flex-shrink-0 mt-1">
//         {task.completed ? (
//           <CheckCircle2 className="w-6 h-6 text-blue-600" />
//         ) : (
//           <Circle className="w-6 h-6 text-gray-300" />
//         )}
//       </button>
      
//       <div className="flex-grow">
//         <p className={`font-medium text-gray-800 ${task.completed ? 'line-through' : ''}`}>
//           {task.name}
//         </p>
        
//         {task.description && (
//           <p className={`text-sm text-gray-600 mt-1 flex items-start gap-1.5 ${task.completed ? 'line-through' : ''}`}>
//             <AlignLeft className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
//             <span>{task.description}</span>
//           </p>
//         )}
        
//         <div className="flex items-center gap-4 mt-2">
//            <p className="text-xs text-gray-400">
//             Created: {new Date(task.createdAt).toLocaleDateString()}
//            </p>
//            {task.dueDate && (
//             <>
//               <span className="text-gray-300 text-xs">|</span>
//               <p className="text-xs text-gray-500 font-medium flex items-center gap-1">
//                 <CalendarDays className="w-3.5 h-3.5" />
//                 Due: {new Date(task.dueDate).toLocaleDateString()}
//               </p>
//             </>
//            )}
//         </div>
//       </div>
      
//       <div className="flex flex-col items-end gap-2 flex-shrink-0">
//         <span 
//           className={`flex items-center gap-1.5 capitalize text-xs font-semibold px-2.5 py-0.5 rounded-full ${priorityClasses[task.priority]}`}
//         >
//           <Flag className="w-3 h-3" />
//           {task.priority}
//         </span>
//         <button onClick={() => onDelete(task.id)} className="text-gray-400 hover:text-red-500 transition-colors">
//           <Trash2 className="w-5 h-5" />
//         </button>
//       </div>
//     </div>
//   );
// };

// // --- Empty State Component (No changes) ---
// const EmptyState = ({ onAddTaskClick }) => (
//   <div className="text-center py-16 md:py-24 bg-gray-50/50 rounded-lg">
//     <div className="flex flex-col items-center gap-4">
//       <div className="bg-gray-200 p-5 rounded-full">
//         <Archive className="w-12 h-12 text-gray-500" />
//       </div>
//       <h3 className="text-xl font-semibold text-gray-800">No tasks yet</h3>
//       <p className="text-gray-500 max-w-sm">
//         Create your first task to get started with AI-powered priority management.
//       </p>
//       <button
//         onClick={onAddTaskClick}
//         className="flex items-center gap-1.5 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm"
//       >
//         <Plus className="w-5 h-5" />
//         <span>Create Your First Task</span>
//       </button>
//     </div>
//   </div>
// );

// // --- Add Task Modal Component (Rebuilt to match screenshot) ---
// const AddTaskModal = ({ isOpen, onClose, onAddTask }) => {
//   const [taskTitle, setTaskTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [priority, setPriority] = useState('medium');
//   const [dueDate, setDueDate] = useState('');

//   if (!isOpen) return null;

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!taskTitle.trim()) return;
//     onAddTask({
//       id: crypto.randomUUID(),
//       name: taskTitle.trim(),
//       description: description.trim(),
//       priority,
//       dueDate: dueDate || null, // Store as null if empty
//       completed: false,
//       createdAt: Date.now(),
//     });
//     // Reset form
//     setTaskTitle('');
//     setDescription('');
//     setPriority('medium');
//     setDueDate('');
//     onClose();
//   };

//   return (
//     <div 
//       className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//       onClick={onClose}
//     >
//       <div 
//         className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl font-semibold text-gray-900">Create New Task</h2>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
//             <X className="w-6 h-6" />
//           </button>
//         </div>
        
//         <form onSubmit={handleSubmit}>
//           <div className="space-y-4">
            
//             {/* Task Title Input */}
//             <div>
//               <label htmlFor="taskTitle" className="block text-sm font-medium text-gray-700 mb-1">
//                 Task Title <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 id="taskTitle"
//                 value={taskTitle}
//                 onChange={(e) => setTaskTitle(e.target.value)}
//                 placeholder="Enter task title..."
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>

//             {/* Description Input */}
//             <div>
//               <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
//                 Description
//               </label>
//               <textarea
//                 id="description"
//                 rows="3"
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 placeholder="Enter task description..."
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>
            
//             {/* Priority Input */}
//             <div>
//               <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
//                 Priority
//               </label>
//               <div className="relative">
//                 <select 
//                   id="priority"
//                   value={priority}
//                   onChange={(e) => setPriority(e.target.value)}
//                   className="appearance-none w-full bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 >
//                   <option value="low">Low Priority</option>
//                   <option value="medium">Medium Priority</option>
//                   <option value="high">High Priority</option>
//                 </select>
//                 <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//               </div>
//             </div>

//             {/* Due Date Input */}
//             <div>
//               <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
//                 Due Date (Optional)
//               </label>
//               <input
//                 type="date"
//                 id="dueDate"
//                 value={dueDate}
//                 onChange={(e) => setDueDate(e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 // Set min date to today
//                 min={new Date().toISOString().split("T")[0]} 
//               />
//             </div>

//           </div>
          
//           {/* Form Actions */}
//           <div className="flex justify-end gap-3 mt-6">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 shadow-sm"
//             >
//               Create Task
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };


// // --- Main App Component (Updated with new sort logic) ---
// export default function App() {
//   const [tasks, setTasks] = useState([]);
//   const [filter, setFilter] = useState('all'); // 'all', 'pending', 'completed'
//   const [sortBy, setSortBy] = useState('priority'); // 'priority', 'newest', 'oldest', 'dueDate'
//   const [isModalOpen, setIsModalOpen] = useState(false);
  
//   // Filter tasks (No changes)
//   const filteredTasks = useMemo(() => {
//     return tasks.filter(task => {
//       if (filter === 'pending') return !task.completed;
//       if (filter === 'completed') return task.completed;
//       return true; // 'all'
//     });
//   }, [tasks, filter]);
  
//   // Sort tasks (Updated with 'dueDate' logic)
//   const sortedTasks = useMemo(() => {
//     const priorityValues = { high: 3, medium: 2, low: 1 };
    
//     return [...filteredTasks].sort((a, b) => {
//       switch (sortBy) {
//         case 'priority':
//           return priorityValues[b.priority] - priorityValues[a.priority];
//         case 'newest':
//           return b.createdAt - a.createdAt;
//         case 'oldest':
//           return a.createdAt - b.createdAt;
//         case 'dueDate':
//           // Tasks without due dates go to the bottom
//           if (a.dueDate && !b.dueDate) return -1;
//           if (!a.dueDate && b.dueDate) return 1;
//           if (!a.dueDate && !b.dueDate) return 0;
//           // Sort tasks with due dates
//           return new Date(a.dueDate) - new Date(b.dueDate);
//         default:
//           return 0;
//       }
//     });
//   }, [filteredTasks, sortBy]);
  
//   // --- Event Handlers (No changes) ---
//   const handleAddTask = (newTask) => {
//     setTasks(prevTasks => [...prevTasks, newTask]);
//   };
  
//   const handleToggleTask = (taskId) => {
//     setTasks(prevTasks =>
//       prevTasks.map(task =>
//         task.id === taskId ? { ...task, completed: !task.completed } : task
//       )
//     );
//   };
  
//   const handleDeleteTask = (taskId) => {
//     setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
//   };
  
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Header />
      
//       <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
//         <StatsCards tasks={tasks} />
        
//         <FilterBar 
//           filter={filter}
//           setFilter={setFilter}
//           setSortBy={setSortBy}
//           onAddTaskClick={() => setIsModalOpen(true)}
//         />
        
//         {/* Task List or Empty State */}
//         <div className="mt-6">
//           {tasks.length === 0 ? (
//             <EmptyState onAddTaskClick={() => setIsModalOpen(true)} />
//           ) : sortedTasks.length === 0 ? (
//              <div className="text-center py-16 md:py-24 bg-gray-50/50 rounded-lg">
//                 <h3 className="text-xl font-semibold text-gray-800">No tasks match your filter</h3>
//                 <p className="text-gray-500 max-w-sm mx-auto mt-2">
//                   Try adjusting your filter settings to find what you're looking for.
//                 </p>
//              </div>
//           ) : (
//             <div className="space-y-3">
//               {sortedTasks.map(task => (
//                 <TaskItem 
//                   key={task.id} 
//                   task={task}
//                   onToggle={handleToggleTask}
//                   onDelete={handleDeleteTask}
//                 />
//               ))}
//             </div>
//           )}
//         </div>
//       </main>
      
//       <AddTaskModal 
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onAddTask={handleAddTask}
//       />
//     </div>
//   );
// }


// import React, { useState, useMemo } from 'react';
// import { 
//   ListChecks, 
//   CheckCircle2, 
//   Clock, 
//   AlertTriangle, 
//   Plus, 
//   Archive, 
//   ChevronDown, 
//   ListTodo, 
//   Trash2, 
//   Circle,
//   X,
//   Flag,
//   CalendarDays, // Added for Due Date
//   AlignLeft      // Added for Description
// } from 'lucide-react';

// // --- Header Component ---
// const Header = () => (
//   <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="flex justify-between items-center h-16">
//         {/* Logo and Title */}
//         <div className="flex items-center gap-3">
//           <div className="bg-blue-600 p-2 rounded-lg shadow-md shadow-blue-500/30">
//             <ListChecks className="w-6 h-6 text-white" />
//           </div>
//           <div>
//             <h1 className="text-xl font-bold text-gray-900">Smart Task Manager</h1>
//             <p className="text-sm text-gray-500">AI-Powered Priority Assistant</p>
//           </div>
//         </div>
        
//         {/* AI Status */}
//         <div className="flex items-center gap-2">
//           <div className="relative flex items-center justify-center w-3 h-3">
//             <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></div>
//             <div className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></div>
//           </div>
//           <span className="text-sm font-medium text-gray-700">AI Assistant Active</span>
//         </div>
//       </div>
//     </div>
//   </header>
// );

// // --- Statistics Card Component ---
// const StatCard = ({ title, value, icon, colorClass, bgColorClass, shadowClass }) => {
//   const Icon = icon;
//   return (
//     <div className={`bg-white p-5 rounded-xl shadow-md ${shadowClass} border border-gray-100 flex justify-between items-center transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-lg`}>
//       <div>
//         <p className="text-sm font-medium text-gray-500">{title}</p>
//         <p className="text-3xl font-bold text-gray-900">{value}</p>
//       </div>
//       <div className={`p-3 rounded-full ${colorClass} ${bgColorClass} bg-opacity-100`}>
//         <Icon className={`w-6 h-6 ${colorClass}`} />
//       </div>
//     </div>
//   );
// };

// // --- Statistics Section ---
// const StatsCards = ({ tasks }) => {
//   const totalTasks = tasks.length;
//   const completedTasks = tasks.filter(task => task.completed).length;
//   const pendingTasks = totalTasks - completedTasks;
//   const highPriorityTasks = tasks.filter(task => !task.completed && task.priority === 'high').length;

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
//       <StatCard 
//         title="Total Tasks" 
//         value={totalTasks} 
//         icon={ListTodo} 
//         colorClass="text-blue-600"
//         bgColorClass="bg-blue-100"
//         shadowClass="shadow-blue-500/10"
//       />
//       <StatCard 
//         title="Completed" 
//         value={completedTasks} 
//         icon={CheckCircle2} 
//         colorClass="text-green-600"
//         bgColorClass="bg-green-100"
//         shadowClass="shadow-green-500/10"
//       />
//       <StatCard 
//         title="Pending" 
//         value={pendingTasks} 
//         icon={Clock} 
//         colorClass="text-yellow-600"
//         bgColorClass="bg-yellow-100"
//         shadowClass="shadow-yellow-500/10"
//       />
//       <StatCard 
//         title="High Priority" 
//         value={highPriorityTasks} 
//         icon={AlertTriangle} 
//         colorClass="text-red-600"
//         bgColorClass="bg-red-100"
//         shadowClass="shadow-red-500/10"
//       />
//     </div>
//   );
// };

// // --- Filter Bar Component ---
// const FilterBar = ({ filter, setFilter, setSortBy, onAddTaskClick }) => {
//   const filters = [
//     { id: 'all', name: 'All Tasks', icon: ListTodo },
//     { id: 'pending', name: 'Pending', icon: Clock },
//     { id: 'completed', name: 'Completed', icon: CheckCircle2 },
//   ];

//   return (
//     <div className="flex flex-wrap gap-4 justify-between items-center my-6">
//       {/* Filter Buttons */}
//       <div className="flex items-center gap-2">
//         <span className="text-sm font-medium text-gray-600">Filter:</span>
//         <div className="flex items-center bg-gray-200 p-1 rounded-lg">
//           {filters.map(f => (
//             <button
//               key={f.id}
//               onClick={() => setFilter(f.id)}
//               className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all
//                 ${filter === f.id 
//                   ? 'bg-white text-blue-600 shadow-sm' 
//                   : 'text-gray-600 hover:text-gray-800'
//                 } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1`}
//             >
//               <f.icon className="w-4 h-4" />
//               <span>{f.name}</span>
//             </button>
//           ))}
//         </div>
//       </div>
      
//       {/* Sort and Add Task */}
//       <div className="flex items-center gap-4">
//         <div className="flex items-center gap-2">
//           <label htmlFor="sort" className="text-sm font-medium text-gray-600">Sort by:</label>
//           <div className="relative">
//             <select 
//               id="sort"
//               onChange={(e) => setSortBy(e.target.value)}
//               className="appearance-none bg-white border border-gray-300 rounded-md pl-3 pr-8 py-1.5 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             >
//               <option value="priority">Priority</option>
//               <option value="dueDate">Due Date</option>
//               <option value="newest">Newest</option>
//               <option value="oldest">Oldest</option>
//             </select>
//             <ChevronDown className="w-4 h-4 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//           </div>
//         </div>
        
//         <button
//           onClick={onAddTaskClick}
//           className="flex items-center gap-1.5 bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//         >
//           <Plus className="w-5 h-5" />
//           <span>Add Task</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// // --- Task Item Component ---
// const TaskItem = ({ task, onToggle, onDelete }) => {
//   const priorityClasses = {
//     low: 'bg-green-100 text-green-700',
//     medium: 'bg-yellow-100 text-yellow-700',
//     high: 'bg-red-100 text-red-700',
//   };

//   return (
//     <div className={`bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-start gap-4 transition-all duration-200 hover:shadow-md hover:bg-gray-50 group`}>
//       <button onClick={() => onToggle(task.id)} className="flex-shrink-0 mt-1.5">
//         {task.completed ? (
//           <CheckCircle2 className="w-6 h-6 text-blue-600" />
//         ) : (
//           <Circle className="w-6 h-6 text-gray-300 hover:text-gray-400" />
//         )}
//       </button>
      
//       <div className="flex-grow">
//         <p className={`font-semibold text-gray-800 ${task.completed ? 'line-through text-gray-500' : ''}`}>
//           {task.name}
//         </p>
        
//         {task.description && (
//           <p className={`text-sm text-gray-500 mt-1 flex items-start gap-1.5 ${task.completed ? 'line-through' : ''}`}>
//             <AlignLeft className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
//             <span>{task.description}</span>
//           </p>
//         )}
        
//         <div className="flex items-center flex-wrap gap-x-4 gap-y-1 mt-2">
//            <p className="text-xs text-gray-400">
//             Created: {new Date(task.createdAt).toLocaleDateString()}
//            </p>
//            {task.dueDate && (
//             <>
//               <span className="text-gray-300 text-xs hidden sm:inline">|</span>
//               <p className={`text-xs font-medium flex items-center gap-1 ${new Date(task.dueDate) < new Date() && !task.completed ? 'text-red-500' : 'text-gray-500'}`}>
//                 <CalendarDays className="w-3.5 h-3.5" />
//                 Due: {new Date(task.dueDate).toLocaleDateString()}
//               </p>
//             </>
//            )}
//         </div>
//       </div>
      
//       <div className="flex flex-col items-end gap-2 flex-shrink-0 ml-auto pl-2">
//         <span 
//           className={`flex items-center gap-1.5 capitalize text-xs font-semibold px-2.5 py-0.5 rounded-full ${priorityClasses[task.priority]}`}
//         >
//           <Flag className="w-3 h-3" />
//           {task.priority}
//         </span>
//         <button onClick={() => onDelete(task.id)} className="text-gray-400 hover:text-red-500 transition-colors sm:opacity-0 sm:group-hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-500 rounded">
//           <Trash2 className="w-5 h-5" />
//         </button>
//       </div>
//     </div>
//   );
// };

// // --- Empty State Component ---
// const EmptyState = ({ onAddTaskClick }) => (
//   <div className="text-center py-16 md:py-24 bg-white rounded-lg shadow-sm border border-gray-200">
//     <div className="flex flex-col items-center gap-4">
//       <div className="bg-blue-100 p-6 rounded-full">
//         <Archive className="w-16 h-16 text-blue-500" />
//       </div>
//       <h3 className="text-2xl font-semibold text-gray-800 mt-2">No tasks yet</h3>
//       <p className="text-gray-500 max-w-sm mt-1">
//         Create your first task to get started with AI-powered priority management.
//       </p>
//       <button
//         onClick={onAddTaskClick}
//         className="flex items-center gap-1.5 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm hover:shadow-lg mt-6 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//       >
//         <Plus className="w-5 h-5" />
//         <span>Create Your First Task</span>
//       </button>
//     </div>
//   </div>
// );

// // --- Add Task Modal Component ---
// const AddTaskModal = ({ isOpen, onClose, onAddTask }) => {
//   const [taskTitle, setTaskTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [priority, setPriority] = useState('medium');
//   const [dueDate, setDueDate] = useState('');

//   if (!isOpen) return null;

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!taskTitle.trim()) return;
//     onAddTask({
//       id: crypto.randomUUID(),
//       name: taskTitle.trim(),
//       description: description.trim(),
//       priority,
//       dueDate: dueDate || null, // Store as null if empty
//       completed: false,
//       createdAt: Date.now(),
//     });
//     // Reset form
//     setTaskTitle('');
//     setDescription('');
//     setPriority('medium');
//     setDueDate('');
//     onClose();
//   };

//   return (
//     <div 
//       className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300"
//       onClick={onClose}
//     >
//       <div 
//         className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md transition-transform duration-300 scale-100"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl font-semibold text-gray-900">Create New Task</h2>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600 rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-gray-400">
//             <X className="w-6 h-6" />
//           </button>
//         </div>
        
//         <form onSubmit={handleSubmit}>
//           <div className="space-y-4">
            
//             {/* Task Title Input */}
//             <div>
//               <label htmlFor="taskTitle" className="block text-sm font-medium text-gray-700 mb-1">
//                 Task Title <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 id="taskTitle"
//                 value={taskTitle}
//                 onChange={(e) => setTaskTitle(e.target.value)}
//                 placeholder="Enter task title..."
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>

//             {/* Description Input */}
//             <div>
//               <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
//                 Description
//               </label>
//               <textarea
//                 id="description"
//                 rows="3"
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 placeholder="Enter task description..."
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>
            
//             {/* Priority Input */}
//             <div>
//               <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
//                 Priority
//               </label>
//               <div className="relative">
//                 <select 
//                   id="priority"
//                   value={priority}
//                   onChange={(e) => setPriority(e.target.value)}
//                   className="appearance-none w-full bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 >
//                   <option value="low">Low Priority</option>
//                   <option value="medium">Medium Priority</option>
//                   <option value="high">High Priority</option>
//                 </select>
//                 <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//               </div>
//             </div>

//             {/* Due Date Input */}
//             <div>
//               <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
//                 Due Date (Optional)
//               </label>
//               <input
//                 type="date"
//                 id="dueDate"
//                 value={dueDate}
//                 onChange={(e) => setDueDate(e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 // Set min date to today
//                 min={new Date().toISOString().split("T")[0]} 
//               />
//             </div>

//           </div>
          
//           {/* Form Actions */}
//           <div className="flex justify-end gap-3 mt-6">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//             >
//               Create Task
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };


// // --- Main App Component ---
// export default function App() {
//   const [tasks, setTasks] = useState([]);
//   const [filter, setFilter] = useState('all'); // 'all', 'pending', 'completed'
//   const [sortBy, setSortBy] = useState('priority'); // 'priority', 'newest', 'oldest', 'dueDate'
//   const [isModalOpen, setIsModalOpen] = useState(false);
  
//   // Filter tasks (No changes)
//   const filteredTasks = useMemo(() => {
//     return tasks.filter(task => {
//       if (filter === 'pending') return !task.completed;
//       if (filter === 'completed') return task.completed;
//       return true; // 'all'
//     });
//   }, [tasks, filter]);
  
//   // Sort tasks (No changes)
//   const sortedTasks = useMemo(() => {
//     const priorityValues = { high: 3, medium: 2, low: 1 };
    
//     return [...filteredTasks].sort((a, b) => {
//       switch (sortBy) {
//         case 'priority':
//           return priorityValues[b.priority] - priorityValues[a.priority];
//         case 'newest':
//           return b.createdAt - a.createdAt;
//         case 'oldest':
//           return a.createdAt - b.createdAt;
//         case 'dueDate':
//           // Tasks without due dates go to the bottom
//           if (a.dueDate && !b.dueDate) return -1;
//           if (!a.dueDate && b.dueDate) return 1;
//           if (!a.dueDate && !b.dueDate) return 0;
//           // Sort tasks with due dates
//           return new Date(a.dueDate) - new Date(b.dueDate);
//         default:
//           return 0;
//       }
//     });
//   }, [filteredTasks, sortBy]);
  
//   // --- Event Handlers (No changes) ---
//   const handleAddTask = (newTask) => {
//     setTasks(prevTasks => [...prevTasks, newTask]);
//   };
  
//   const handleToggleTask = (taskId) => {
//     setTasks(prevTasks =>
//       prevTasks.map(task =>
//         task.id === taskId ? { ...task, completed: !task.completed } : task
//       )
//     );
//   };
  
//   const handleDeleteTask = (taskId) => {
//     setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
//   };
  
//   return (
//     <div className="min-h-screen bg-gray-100">
//       <Header />
      
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
//         <StatsCards tasks={tasks} />
        
//         <FilterBar 
//           filter={filter}
//           setFilter={setFilter}
//           setSortBy={setSortBy}
//           onAddTaskClick={() => setIsModalOpen(true)}
//         />
        
//         {/* Task List or Empty State */}
//         <div className="mt-6">
//           {tasks.length === 0 ? (
//             <EmptyState onAddTaskClick={() => setIsModalOpen(true)} />
//           ) : sortedTasks.length === 0 ? (
//              <div className="text-center py-16 md:py-24 bg-white rounded-lg shadow-sm border border-gray-200">
//                 <h3 className="text-xl font-semibold text-gray-800">No tasks match your filter</h3>
//                 <p className="text-gray-500 max-w-sm mx-auto mt-2">
//                   Try adjusting your filter settings to find what you're looking for.
//                 </p>
//              </div>
//           ) : (
//             <div className="space-y-3">
//               {sortedTasks.map(task => (
//                 <TaskItem 
//                   key={task.id} 
//                   task={task}
//                   onToggle={handleToggleTask}
//                   onDelete={handleDeleteTask}
//                 />
//               ))}
//             </div>
//           )}
//         </div>
//       </main>
      
//       <AddTaskModal 
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onAddTask={handleAddTask}
//       />
//     </div>
//   );
// }

// import React, { useState, useMemo, useEffect } from 'react'; // Removed useEffect
// import { 
//   ListChecks, 
//   CheckCircle2, 
//   Clock, 
//   AlertTriangle, 
//   Plus, 
//   Archive, 
//   ChevronDown, 
//   ListTodo, 
//   Trash2, 
//   Circle,
//   X,
//   Flag,
//   CalendarDays, // Added for Due Date
//   AlignLeft      // Added for Description
// } from 'lucide-react';

// // --- API Base URL (Removed) ---
// // const API_URL = 'http://localhost:3001/api';

// // --- Header Component (No changes) ---
// const Header = () => (
//   <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="flex justify-between items-center h-16">
//         {/* Logo and Title */}
//         <div className="flex items-center gap-3">
//           <div className="bg-blue-600 p-2 rounded-lg shadow-md shadow-blue-500/30">
//             <ListChecks className="w-6 h-6 text-white" />
//           </div>
//           <div>
//             <h1 className="text-xl font-bold text-gray-900">Smart Task Manager</h1>
//             <p className="text-sm text-gray-500">AI-Powered Priority Assistant</p>
//           </div>
//         </div>
        
//         {/* AI Status */}
//         <div className="flex items-center gap-2">
//           <div className="relative flex items-center justify-center w-3 h-3">
//             <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></div>
//             <div className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></div>
//           </div>
//           <span className="text-sm font-medium text-gray-700">AI Assistant Active</span>
//         </div>
//       </div>
//     </div>
//   </header>
// );

// // --- Statistics Card Component (No changes) ---
// const StatCard = ({ title, value, icon, colorClass, bgColorClass, shadowClass }) => {
//   const Icon = icon;
//   return (
//     <div className={`bg-white p-5 rounded-xl shadow-md ${shadowClass} border border-gray-100 flex justify-between items-center transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-lg`}>
//       <div>
//         <p className="text-sm font-medium text-gray-500">{title}</p>
//         <p className="text-3xl font-bold text-gray-900">{value}</p>
//       </div>
//       <div className={`p-3 rounded-full ${colorClass} ${bgColorClass} bg-opacity-100`}>
//         <Icon className={`w-6 h-6 ${colorClass}`} />
//       </div>
//     </div>
//   );
// };

// // --- Statistics Section (No changes) ---
// const StatsCards = ({ tasks }) => {
//   const totalTasks = tasks.length;
//   const completedTasks = tasks.filter(task => task.completed).length;
//   const pendingTasks = totalTasks - completedTasks;
//   const highPriorityTasks = tasks.filter(task => !task.completed && task.priority === 'high').length;

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
//       <StatCard 
//         title="Total Tasks" 
//         value={totalTasks} 
//         icon={ListTodo} 
//         colorClass="text-blue-600"
//         bgColorClass="bg-blue-100"
//         shadowClass="shadow-blue-500/10"
//       />
//       <StatCard 
//         title="Completed" 
//         value={completedTasks} 
//         icon={CheckCircle2} 
//         colorClass="text-green-600"
//         bgColorClass="bg-green-100"
//         shadowClass="shadow-green-500/10"
//       />
//       <StatCard 
//         title="Pending" 
//         value={pendingTasks} 
//         icon={Clock} 
//         colorClass="text-yellow-600"
//         bgColorClass="bg-yellow-100"
//         shadowClass="shadow-yellow-500/10"
//       />
//       <StatCard 
//         title="High Priority" 
//         value={highPriorityTasks} 
//         icon={AlertTriangle} 
//         colorClass="text-red-600"
//         bgColorClass="bg-red-100"
//         shadowClass="shadow-red-500/10"
//       />
//     </div>
//   );
// };

// // --- Filter Bar Component (No changes) ---
// const FilterBar = ({ filter, setFilter, setSortBy, onAddTaskClick }) => {
//   const filters = [
//     { id: 'all', name: 'All Tasks', icon: ListTodo },
//     { id: 'pending', name: 'Pending', icon: Clock },
//     { id: 'completed', name: 'Completed', icon: CheckCircle2 },
//   ];

//   return (
//     <div className="flex flex-wrap gap-4 justify-between items-center my-6">
//       {/* Filter Buttons */}
//       <div className="flex items-center gap-2">
//         <span className="text-sm font-medium text-gray-600">Filter:</span>
//         <div className="flex items-center bg-gray-200 p-1 rounded-lg">
//           {filters.map(f => (
//             <button
//               key={f.id}
//               onClick={() => setFilter(f.id)}
//               className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ease-in-out
//                 ${filter === f.id 
//                   ? 'bg-white text-blue-700 shadow-md' 
//                   : 'text-gray-500 hover:text-gray-900 hover:bg-white/60'
//                 } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
//             >
//               <f.icon className="w-4 h-4" />
//               <span>{f.name}</span>
//             </button>
//           ))}
//         </div>
//       </div>
      
//       {/* Sort and Add Task */}
//       <div className="flex items-center gap-4">
//         <div className="flex items-center gap-2">
//           <label htmlFor="sort" className="text-sm font-medium text-gray-600">Sort by:</label>
//           <div className="relative">
//             <select 
//               id="sort"
//               onChange={(e) => setSortBy(e.target.value)}
//               className="appearance-none bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             >
//               <option value="priority">Priority</option>
//               <option value="dueDate">Due Date</option>
//               <option value="newest">Newest</option>
//               <option value="oldest">Oldest</option>
//             </select>
//             <ChevronDown className="w-4 h-4 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//           </div>
//         </div>
        
//         <button
//           onClick={onAddTaskClick}
//           className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//         >
//           <Plus className="w-5 h-5" />
//           <span>Add Task</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// // --- Task Item Component (No changes) ---
// const TaskItem = ({ task, onToggle, onDelete }) => {
//   const priorityClasses = {
//     low: 'bg-green-100 text-green-700',
//     medium: 'bg-yellow-100 text-yellow-700',
//     high: 'bg-red-100 text-red-700',
//   };

//   // Helper to format date consistently
//   const formatDate = (dateString) => {
//     if (!dateString) return null;
//     // Add timezone offset to display date as entered, not as UTC
//     const date = new Date(dateString);
//     const userTimezoneOffset = date.getTimezoneOffset() * 60000;
//     const adjustedDate = new Date(date.getTime() + userTimezoneOffset);
    
//     return adjustedDate.toLocaleDateString(undefined, {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//     });
//   };

//   const formattedDueDate = formatDate(task.dueDate);
//   const formattedCreatedAt = formatDate(task.createdAt);

//   return (
//     <div className={`bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-start gap-4 transition-all duration-200 hover:shadow-md hover:bg-gray-50 group`}>
//       <button onClick={() => onToggle(task.id)} className="flex-shrink-0 mt-1.5">
//         {task.completed ? (
//           <CheckCircle2 className="w-6 h-6 text-blue-600" />
//         ) : (
//           <Circle className="w-6 h-6 text-gray-300 hover:text-blue-500 transition-colors" />
//         )}
//       </button>
      
//       <div className="flex-grow">
//         <p className={`font-semibold text-gray-800 ${task.completed ? 'line-through text-gray-500' : ''}`}>
//           {task.name}
//         </p>
        
//         {task.description && (
//           <p className={`text-sm text-gray-500 mt-1 flex items-start gap-1.5 ${task.completed ? 'line-through' : ''}`}>
//             <AlignLeft className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
//             <span>{task.description}</span>
//           </p>
//         )}
        
//         <div className="flex items-center flex-wrap gap-x-4 gap-y-1 mt-2">
//            <p className="text-xs text-gray-400">
//             Created: {formattedCreatedAt}
//            </p>
//            {formattedDueDate && (
//             <>
//               <span className="text-gray-300 text-xs hidden sm:inline">|</span>
//               <p className={`text-xs font-medium flex items-center gap-1 ${new Date(task.dueDate) < new Date() && !task.completed ? 'text-red-500' : 'text-gray-500'}`}>
//                 <CalendarDays className="w-3.5 h-3.5" />
//                 Due: {formattedDueDate}
//               </p>
//             </>
//            )}
//         </div>
//       </div>
      
//       <div className="flex flex-col items-end gap-2 flex-shrink-0 ml-auto pl-2">
//         <span 
//           className={`flex items-center gap-1.5 capitalize text-xs font-semibold px-2.5 py-0.5 rounded-full ${priorityClasses[task.priority]}`}
//         >
//           <Flag className="w-3 h-3" />
//           {task.priority}
//         </span>
//         <button onClick={() => onDelete(task.id)} className="text-gray-400 hover:text-red-500 transition-all sm:opacity-0 sm:group-hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-500 rounded-md p-1 hover:bg-red-100">
//           <Trash2 className="w-5 h-5" />
//         </button>
//       </div>
//     </div>
//   );
// };

// // --- Empty State Component (No changes) ---
// const EmptyState = ({ onAddTaskClick }) => (
//   <div className="text-center py-16 md:py-24 bg-white rounded-lg shadow-sm border border-gray-200">
//     <div className="flex flex-col items-center gap-4">
//       <div className="bg-blue-100 p-6 rounded-full">
//         <Archive className="w-16 h-16 text-blue-500" />
//       </div>
//       <h3 className="text-2xl font-semibold text-gray-800 mt-2">No tasks yet</h3>
//       <p className="text-gray-500 max-w-sm mt-1">
//         Create your first task to get started with AI-powered priority management.
//       </p>
//       <button
//         onClick={onAddTaskClick}
//         className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg text-base font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 mt-6 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//       >
//         <Plus className="w-5 h-5" />
//         <span>Create Your First Task</span>
//       </button>
//     </div>
//   </div>
// );

// // --- Add Task Modal Component (Priority dropdown RE-ADDED) ---
// const AddTaskModal = ({ isOpen, onClose, onAddTask }) => {
//   const [taskTitle, setTaskTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [priority, setPriority] = useState('medium'); // RE-ADDED
//   const [dueDate, setDueDate] = useState('');

//   if (!isOpen) return null;

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!taskTitle.trim()) return;
    
//     // Create the full task object here
//     const newTask = {
//       id: crypto.randomUUID(), // Generate ID on frontend
//       name: taskTitle.trim(),
//       description: description.trim(),
//       priority: priority, // Use priority from state
//       dueDate: dueDate || null,
//       completed: false, // Set default
//       createdAt: Date.now(), // Set default
//     };

//     onAddTask(newTask); // Pass full task object
    
//     // Reset form
//     setTaskTitle('');
//     setDescription('');
//     setPriority('medium'); // Reset priority
//     setDueDate('');
//     onClose();
//   };

//   return (
//     <div 
//       className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300"
//       onClick={onClose}
//     >
//       <div 
//         className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md transition-transform duration-300 scale-100"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl font-semibold text-gray-900">Create New Task</h2>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600 rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-gray-400">
//             <X className="w-6 h-6" />
//           </button>
//         </div>
        
//         <form onSubmit={handleSubmit}>
//           <div className="space-y-4">
            
//             {/* Task Title Input */}
//             <div>
//               <label htmlFor="taskTitle" className="block text-sm font-medium text-gray-700 mb-1">
//                 Task Title <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 id="taskTitle"
//                 value={taskTitle}
//                 onChange={(e) => setTaskTitle(e.target.value)}
//                 placeholder="Enter task title..."
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>

//             {/* Description Input */}
//             <div>
//               <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
//                 Description
//               </label>
//               <textarea
//                 id="description"
//                 rows="3"
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 placeholder="Enter task description..."
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>
            
//             {/* Priority Input (RE-ADDED) */}
//             <div>
//               <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
//                 Priority
//               </label>
//               <div className="relative">
//                 <select 
//                   id="priority"
//                   value={priority}
//                   onChange={(e) => setPriority(e.target.value)}
//                   className="appearance-none w-full bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2.5 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 >
//                   <option value="low">Low Priority</option>
//                   <option value="medium">Medium Priority</option>
//                   <option value="high">High Priority</option>
//                 </select>
//                 <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//               </div>
//             </div>

//             {/* Due Date Input */}
//             <div>
//               <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
//                 Due Date (Optional)
//               </label>
//               <input
//                 type="date"
//                 id="dueDate"
//                 value={dueDate}
//                 onChange={(e) => setDueDate(e.target.value)}
//                 className="w-full px-3 py-2.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 // Set min date to today
//                 min={new Date().toISOString().split("T")[0]} 
//               />
//             </div>

//           </div>
          
//           {/* Form Actions */}
//           <div className="flex justify-end gap-3 mt-8">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-5 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 hover:border-gray-400 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-5 py-2 bg-gradient-to-r from-blue-600 to-blue-700 border border-transparent rounded-lg text-sm font-medium text-white hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//             >
//               Create Task
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };


// // --- Main App Component (Reverted to frontend-only logic) ---
// export default function App() {
//   const [tasks, setTasks] = useState([]);
//   const [filter, setFilter] = useState('all'); // 'all', 'pending', 'completed'
//   const [sortBy, setSortBy] = useState('priority'); // 'priority', 'newest', 'oldest', 'dueDate'
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   // const [isLoading, setIsLoading] = useState(true); // Removed
//   // const [error, setError] = useState(null); // Removed

//   // --- Fetch Tasks (Removed) ---

//   // --- Load tasks on component mount (Removed) ---
  
//   // Filter tasks (No changes)
//   const filteredTasks = useMemo(() => {
//     return tasks.filter(task => {
//       if (filter === 'pending') return !task.completed;
//       if (filter === 'completed') return task.completed;
//       return true; // 'all'
//     });
//   }, [tasks, filter]);
  
//   // Sort tasks (No changes)
//   const sortedTasks = useMemo(() => {
//     const priorityValues = { high: 3, medium: 2, low: 1 };
    
//     return [...filteredTasks].sort((a, b) => {
//       switch (sortBy) {
//         case 'priority':
//           return priorityValues[b.priority] - priorityValues[a.priority];
//         case 'newest':
//           return b.createdAt - a.createdAt;
//         case 'oldest':
//           return a.createdAt - b.createdAt;
//         case 'dueDate':
//           // Tasks without due dates go to the bottom
//           if (a.dueDate && !b.dueDate) return -1;
//           if (!a.dueDate && b.dueDate) return 1;
//           if (!a.dueDate && !b.dueDate) return 0;
//           // Sort tasks with due dates
//           return new Date(a.dueDate) - new Date(b.dueDate);
//         default:
//           return 0;
//       }
//     });
//   }, [filteredTasks, sortBy]);
  
//   // --- Event Handlers (Reverted to useState) ---
//   const handleAddTask = (newTask) => {
//     setTasks(prevTasks => [...prevTasks, newTask]);
//   };
  
//   const handleToggleTask = (taskId) => {
//     setTasks(prevTasks =>
//       prevTasks.map(t =>
//         t.id === taskId ? { ...t, completed: !t.completed } : t
//       )
//     );
//   };
  
//   const handleDeleteTask = (taskId) => {
//     setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
//   };
  
//   return (
//     <div className="min-h-screen bg-gray-100">
//       <Header />
      
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
//         <StatsCards tasks={tasks} />
        
//         <FilterBar 
//           filter={filter}
//           setFilter={setFilter}
//           setSortBy={setSortBy}
//           onAddTaskClick={() => setIsModalOpen(true)}
//         />

//         {/* --- Error Display (Removed) --- */}
        
//         {/* Task List or Empty State (Removed isLoading) */}
//         <div className="mt-6">
//           {tasks.length === 0 ? (
//             <EmptyState onAddTaskClick={() => setIsModalOpen(true)} />
//           ) : sortedTasks.length === 0 ? (
//              <div className="text-center py-16 md:py-24 bg-white rounded-lg shadow-sm border border-gray-200">
//                 <h3 className="text-xl font-semibold text-gray-800">No tasks match your filter</h3>
//                 <p className="text-gray-500 max-w-sm mx-auto mt-2">
//                   Try adjusting your filter settings to find what you're looking for.
//                 </p>
//              </div>
//           ) : (
//             <div className="space-y-3">
//               {sortedTasks.map(task => (
//                 <TaskItem 
//                   key={task.id} 
//                   task={task}
//                   onToggle={handleToggleTask}
//                   onDelete={handleDeleteTask}
//                 />
//               ))}
//             </div>
//           )}
//         </div>
//       </main>
      
//       <AddTaskModal 
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onAddTask={handleAddTask}
//       />
//     </div>
//   );
// }



import React, { useState, useMemo, useEffect } from 'react'; // Re-added useEffect
import { 
  ListChecks, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Plus, 
  Archive, 
  ChevronDown, 
  ListTodo, 
  Trash2, 
  Circle,
  X,
  Flag,
  CalendarDays, // Added for Due Date
  AlignLeft      // Added for Description
} from 'lucide-react';

// --- API Base URL (Removed) ---
// const API_URL = 'http://localhost:3001/api';

// --- Header Component (No changes) ---
const Header = () => (
  <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        {/* Logo and Title */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg shadow-md shadow-blue-500/30">
            <ListChecks className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Smart Task Manager</h1>
            <p className="text-sm text-gray-500">AI-Powered Priority Assistant</p>
          </div>
        </div>
        
        {/* AI Status */}
        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center w-3 h-3">
            <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></div>
            <div className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></div>
          </div>
          <span className="text-sm font-medium text-gray-700">AI Assistant Active</span>
        </div>
      </div>
    </div>
  </header>
);

// --- Statistics Card Component (No changes) ---
const StatCard = ({ title, value, icon, colorClass, bgColorClass, shadowClass }) => {
  const Icon = icon;
  return (
    <div className={`bg-white p-5 rounded-xl shadow-md ${shadowClass} border border-gray-100 flex justify-between items-center transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-lg`}>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>
      <div className={`p-3 rounded-full ${colorClass} ${bgColorClass} bg-opacity-100`}>
        <Icon className={`w-6 h-6 ${colorClass}`} />
      </div>
    </div>
  );
};

// --- Statistics Section (No changes) ---
const StatsCards = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const highPriorityTasks = tasks.filter(task => !task.completed && task.priority === 'high').length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      <StatCard 
        title="Total Tasks" 
        value={totalTasks} 
        icon={ListTodo} 
        colorClass="text-blue-600"
        bgColorClass="bg-blue-100"
        shadowClass="shadow-blue-500/10"
      />
      <StatCard 
        title="Completed" 
        value={completedTasks} 
        icon={CheckCircle2} 
        colorClass="text-green-600"
        bgColorClass="bg-green-100"
        shadowClass="shadow-green-500/10"
      />
      <StatCard 
        title="Pending" 
        value={pendingTasks} 
        icon={Clock} 
        colorClass="text-yellow-600"
        bgColorClass="bg-yellow-100"
        shadowClass="shadow-yellow-500/10"
      />
      <StatCard 
        title="High Priority" 
        value={highPriorityTasks} 
        icon={AlertTriangle} 
        colorClass="text-red-600"
        bgColorClass="bg-red-100"
        shadowClass="shadow-red-500/10"
      />
    </div>
  );
};

// --- Filter Bar Component (No changes) ---
const FilterBar = ({ filter, setFilter, setSortBy, onAddTaskClick }) => {
  const filters = [
    { id: 'all', name: 'All Tasks', icon: ListTodo },
    { id: 'pending', name: 'Pending', icon: Clock },
    { id: 'completed', name: 'Completed', icon: CheckCircle2 },
  ];

  return (
    <div className="flex flex-wrap gap-4 justify-between items-center my-6">
      {/* Filter Buttons */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-600">Filter:</span>
        <div className="flex items-center bg-gray-200 p-1 rounded-lg">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ease-in-out
                ${filter === f.id 
                  ? 'bg-white text-blue-700 shadow-md' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-white/60'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
            >
              <f.icon className="w-4 h-4" />
              <span>{f.name}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Sort and Add Task */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm font-medium text-gray-600">Sort by:</label>
          <div className="relative">
            <select 
              id="sort"
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="priority">Priority</option>
              <option value="dueDate">Due Date</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
            <ChevronDown className="w-4 h-4 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
        
        <button
          onClick={onAddTaskClick}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Task</span>
        </button>
      </div>
    </div>
  );
};

// --- Task Item Component (No changes) ---
const TaskItem = ({ task, onToggle, onDelete }) => {
  const priorityClasses = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700',
  };

  // Helper to format date consistently
  const formatDate = (dateString) => {
    if (!dateString) return null;
    // Add timezone offset to display date as entered, not as UTC
    const date = new Date(dateString);
    const userTimezoneOffset = date.getTimezoneOffset() * 60000;
    const adjustedDate = new Date(date.getTime() + userTimezoneOffset);
    
    return adjustedDate.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formattedDueDate = formatDate(task.dueDate);
  const formattedCreatedAt = formatDate(task.createdAt);

  return (
    <div className={`bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-start gap-4 transition-all duration-200 hover:shadow-md hover:bg-gray-50 group`}>
      <button onClick={() => onToggle(task.id)} className="flex-shrink-0 mt-1.5">
        {task.completed ? (
          <CheckCircle2 className="w-6 h-6 text-blue-600" />
        ) : (
          <Circle className="w-6 h-6 text-gray-300 hover:text-blue-500 transition-colors" />
        )}
      </button>
      
      <div className="flex-grow">
        <p className={`font-semibold text-gray-800 ${task.completed ? 'line-through text-gray-500' : ''}`}>
          {task.name}
        </p>
        
        {task.description && (
          <p className={`text-sm text-gray-500 mt-1 flex items-start gap-1.5 ${task.completed ? 'line-through' : ''}`}>
            <AlignLeft className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
            <span>{task.description}</span>
          </p>
        )}
        
        <div className="flex items-center flex-wrap gap-x-4 gap-y-1 mt-2">
           <p className="text-xs text-gray-400">
            Created: {formattedCreatedAt}
           </p>
           {formattedDueDate && (
            <>
              <span className="text-gray-300 text-xs hidden sm:inline">|</span>
              <p className={`text-xs font-medium flex items-center gap-1 ${new Date(task.dueDate) < new Date() && !task.completed ? 'text-red-500' : 'text-gray-500'}`}>
                <CalendarDays className="w-3.5 h-3.5" />
                Due: {formattedDueDate}
              </p>
            </>
           )}
        </div>
      </div>
      
      <div className="flex flex-col items-end gap-2 flex-shrink-0 ml-auto pl-2">
        <span 
          className={`flex items-center gap-1.5 capitalize text-xs font-semibold px-2.5 py-0.5 rounded-full ${priorityClasses[task.priority]}`}
        >
          <Flag className="w-3 h-3" />
          {task.priority}
        </span>
        <button onClick={() => onDelete(task.id)} className="text-gray-400 hover:text-red-500 transition-all sm:opacity-0 sm:group-hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-500 rounded-md p-1 hover:bg-red-100">
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

// --- Empty State Component (No changes) ---
const EmptyState = ({ onAddTaskClick }) => (
  <div className="text-center py-16 md:py-24 bg-white rounded-lg shadow-sm border border-gray-200">
    <div className="flex flex-col items-center gap-4">
      <div className="bg-blue-100 p-6 rounded-full">
        <Archive className="w-16 h-16 text-blue-500" />
      </div>
      <h3 className="text-2xl font-semibold text-gray-800 mt-2">No tasks yet</h3>
      <p className="text-gray-500 max-w-sm mt-1">
        Create your first task to get started with AI-powered priority management.
      </p>
      <button
        onClick={onAddTaskClick}
        className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg text-base font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 mt-6 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        <Plus className="w-5 h-5" />
        <span>Create Your First Task</span>
      </button>
    </div>
  </div>
);

// --- Add Task Modal Component (Priority dropdown RE-ADDED) ---
const AddTaskModal = ({ isOpen, onClose, onAddTask }) => {
  const [taskTitle, setTaskTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium'); // RE-ADDED
  const [dueDate, setDueDate] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    
    // Create the full task object here
    const newTask = {
      id: crypto.randomUUID(), // Generate ID on frontend
      name: taskTitle.trim(),
      description: description.trim(),
      priority: priority, // Use priority from state
      dueDate: dueDate || null,
      completed: false, // Set default
      createdAt: Date.now(), // Set default
      notified: false, // Add notified flag
    };

    onAddTask(newTask); // Pass full task object
    
    // Reset form
    setTaskTitle('');
    setDescription('');
    setPriority('medium'); // Reset priority
    setDueDate('');
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md transition-transform duration-300 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Create New Task</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-gray-400">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            
            {/* Task Title Input */}
            <div>
              <label htmlFor="taskTitle" className="block text-sm font-medium text-gray-700 mb-1">
                Task Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="taskTitle"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Enter task title..."
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Description Input */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                id="description"
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter task description..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            {/* Priority Input (RE-ADDED) */}
            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <div className="relative">
                <select 
                  id="priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="appearance-none w-full bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2.5 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Due Date Input */}
            <div>
              <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
                Due Date (Optional)
              </label>
              <input
                type="date"
                id="dueDate"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                // Set min date to today
                min={new Date().toISOString().split("T")[0]} 
              />
            </div>

          </div>
          
          {/* Form Actions */}
          <div className="flex justify-end gap-3 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 hover:border-gray-400 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-gradient-to-r from-blue-600 to-blue-700 border border-transparent rounded-lg text-sm font-medium text-white hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


// --- Main App Component (Reverted to frontend-only logic) ---
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'completed'
  const [sortBy, setSortBy] = useState('priority'); // 'priority', 'newest', 'oldest', 'dueDate'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState('default');

  // --- Request notification permission on load ---
  useEffect(() => {
    if ('Notification' in window) {
      if (Notification.permission === 'default') {
        Notification.requestPermission().then(setNotificationPermission);
      } else {
        setNotificationPermission(Notification.permission);
      }
    }
  }, []);

  // --- Check for overdue tasks ---
  useEffect(() => {
    if (notificationPermission !== 'granted') {
      return; // Don't run if permission isn't granted
    }

    const interval = setInterval(() => {
      const now = new Date();
      let tasksToUpdate = [];

      tasks.forEach(task => {
        if (task.dueDate && !task.completed && !task.notified && new Date(task.dueDate) < now) {
          // Task is overdue and hasn't been notified
          new Notification('Task Overdue!', {
            body: `Your task "${task.name}" is now overdue.`,
            silent: false
          });
          tasksToUpdate.push(task.id);
        }
      });

      if (tasksToUpdate.length > 0) {
        setTasks(prevTasks =>
          prevTasks.map(t =>
            tasksToUpdate.includes(t.id) ? { ...t, notified: true } : t
          )
        );
      }
    }, 30000); // Check every 30 seconds

    // Clear interval on cleanup
    return () => clearInterval(interval);
    
  }, [tasks, notificationPermission]); // Re-run if tasks or permission change
  
  // Filter tasks (No changes)
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filter === 'pending') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true; // 'all'
    });
  }, [tasks, filter]);
  
  // Sort tasks (No changes)
  const sortedTasks = useMemo(() => {
    const priorityValues = { high: 3, medium: 2, low: 1 };
    
    return [...filteredTasks].sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          return priorityValues[b.priority] - priorityValues[a.priority];
        case 'newest':
          return b.createdAt - a.createdAt;
        case 'oldest':
          return a.createdAt - b.createdAt;
        case 'dueDate':
          // Tasks without due dates go to the bottom
          if (a.dueDate && !b.dueDate) return -1;
          if (!a.dueDate && b.dueDate) return 1;
          if (!a.dueDate && !b.dueDate) return 0;
          // Sort tasks with due dates
          return new Date(a.dueDate) - new Date(b.dueDate);
        default:
          return 0;
      }
    });
  }, [filteredTasks, sortBy]);
  
  // --- Event Handlers (Reverted to useState) ---
  const handleAddTask = (newTask) => {
    setTasks(prevTasks => [...prevTasks, newTask]);
  };
  
  const handleToggleTask = (taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(t =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      )
    );
  };
  
  const handleDeleteTask = (taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };
  
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <StatsCards tasks={tasks} />
        
        <FilterBar 
          filter={filter}
          setFilter={setFilter}
          setSortBy={setSortBy}
          onAddTaskClick={() => setIsModalOpen(true)}
        />

        {/* --- Error Display (Removed) --- */}
        
        {/* Task List or Empty State (Removed isLoading) */}
        <div className="mt-6">
          {tasks.length === 0 ? (
            <EmptyState onAddTaskClick={() => setIsModalOpen(true)} />
          ) : sortedTasks.length === 0 ? (
             <div className="text-center py-16 md:py-24 bg-white rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-800">No tasks match your filter</h3>
                <p className="text-gray-500 max-w-sm mx-auto mt-2">
                  Try adjusting your filter settings to find what you're looking for.
                </p>
             </div>
          ) : (
            <div className="space-y-3">
              {sortedTasks.map(task => (
                <TaskItem 
                  key={task.id} 
                  task={task}
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      
      <AddTaskModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddTask={handleAddTask}
      />
    </div>
  );
}

