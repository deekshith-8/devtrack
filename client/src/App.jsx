
import { useState } from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  Settings,
  Search,
  Bell,
  Plus,
  ChevronDown,
  MoreHorizontal,
  ArrowUpRight,
  Circle,
  Clock3,
  CheckCircle2,
  Menu,
  Command,
  Zap,
  Filter,
} from 'lucide-react';
import './App.css';

const initialTasks = [
  {
    id: 1,
    title: 'Design the authentication flow',
    project: 'DevTrack',
    priority: 'High',
    status: 'In Progress',
    due: 'Today',
    initials: 'DG',
  },
  {
    id: 2,
    title: 'Set up MongoDB database schema',
    project: 'Backend',
    priority: 'High',
    status: 'Todo',
    due: 'Tomorrow',
    initials: 'DG',
  },
  {
    id: 3,
    title: 'Create dashboard components',
    project: 'Frontend',
    priority: 'Medium',
    status: 'Completed',
    due: 'Dec 16',
    initials: 'DG',
  },
  {
    id: 4,
    title: 'Implement responsive sidebar',
    project: 'Frontend',
    priority: 'Low',
    status: 'In Progress',
    due: 'Dec 18',
    initials: 'DG',
  },
];

const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'My Tasks', icon: CheckSquare },
  { label: 'Calendar', icon: CalendarDays },
];

function Sidebar({ activePage, setActivePage, collapsed, setCollapsed }) {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="brand">
        <div className="brand-icon">
          <Zap size={19} fill="currentColor" />
        </div>
        {!collapsed && (
          <>
            <span className="brand-name">devtrack</span>
            <span className="brand-version">BETA</span>
          </>
        )}
        <button
          className="icon-button sidebar-toggle"
          onClick={() => setCollapsed(!collapsed)}
          title="Toggle sidebar"
        >
          <Menu size={18} />
        </button>
      </div>

      {!collapsed && <div className="workspace-label">WORKSPACE</div>}

      <nav className="navigation">
        {navigation.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className={`nav-item ${activePage === label ? 'active' : ''}`}
            onClick={() => setActivePage(label)}
            title={label}
          >
            <Icon size={18} />
            {!collapsed && <span>{label}</span>}
            {!collapsed && label === 'My Tasks' && (
              <span className="nav-count">4</span>
            )}
          </button>
        ))}
      </nav>

      {!collapsed && (
        <>
          <div className="sidebar-divider" />
          <div className="workspace-label">PERSONAL</div>
          <button
            className={`nav-item ${activePage === 'Settings' ? 'active' : ''}`}
            onClick={() => setActivePage('Settings')}
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>
        </>
      )}

      <div className="sidebar-bottom">
        <div className="user-profile">
          <div className="avatar">DG</div>
          {!collapsed && (
            <div className="user-info">
              <span className="user-name">Deekshith Gowda</span>
              <span className="user-email">Personal workspace</span>
            </div>
          )}
          {!collapsed && <MoreHorizontal size={18} />}
        </div>
      </div>
    </aside>
  );
}

function StatCard({ title, value, description, icon: Icon, trend }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-title">{title}</span>
        <div className="stat-icon">
          <Icon size={18} />
        </div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-description">
        <span className="trend">
          <ArrowUpRight size={14} />
          {trend}
        </span>
        <span>{description}</span>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const icons = {
    'Todo': Circle,
    'In Progress': Clock3,
    'Completed': CheckCircle2,
  };

  const Icon = icons[status] || Circle;

  return (
    <span className={`status-badge ${status.toLowerCase().replace(' ', '-')}`}>
      <Icon size={13} />
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  return (
    <span className={`priority-badge ${priority.toLowerCase()}`}>
      <span className="priority-dot" />
      {priority}
    </span>
  );
}

function Dashboard({ tasks, setTasks, setActivePage }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || task.status === filter;
    return matchesSearch && matchesFilter;
  });

  const completed = tasks.filter((task) => task.status === 'Completed').length;
  const inProgress = tasks.filter((task) => task.status === 'In Progress').length;
  const todo = tasks.filter((task) => task.status === 'Todo').length;

  function addTask() {
    const title = window.prompt('Enter your new task:');
    if (!title?.trim()) return;

    setTasks((previous) => [
      {
        id: Date.now(),
        title: title.trim(),
        project: 'Personal',
        priority: 'Medium',
        status: 'Todo',
        due: 'No date',
        initials: 'DG',
      },
      ...previous,
    ]);
  }

  return (
    <>
      <header className="topbar">
        <div className="breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-separator">/</span>
          <strong>Overview</strong>
        </div>

        <div className="topbar-actions">
          <div className="search-box">
            <Search size={16} />
            <input
              placeholder="Search anything..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <kbd><Command size={11} /> K</kbd>
          </div>
          <button className="icon-button notification-button" title="Notifications">
            <Bell size={18} />
            <span className="notification-dot" />
          </button>
          <div className="topbar-avatar">DG</div>
        </div>
      </header>

      <main className="dashboard-content">
        <section className="welcome-section">
          <div>
            <div className="date-label">TUESDAY, DECEMBER 15</div>
            <h1>Good evening, Deekshith <span>✦</span></h1>
            <p>Here's what's happening with your projects today.</p>
          </div>
          <button className="primary-button" onClick={addTask}>
            <Plus size={17} />
            New task
          </button>
        </section>

        <section className="stats-grid">
          <StatCard
            title="Total tasks"
            value={tasks.length}
            description="Across your workspace"
            icon={CheckSquare}
            trend="Active"
          />
          <StatCard
            title="In progress"
            value={inProgress}
            description="Currently being worked on"
            icon={Clock3}
            trend="Ongoing"
          />
          <StatCard
            title="Completed"
            value={completed}
            description="Successfully finished"
            icon={CheckCircle2}
            trend={`${tasks.length ? Math.round((completed / tasks.length) * 100) : 0}%`}
          />
          <StatCard
            title="To do"
            value={todo}
            description="Waiting to be started"
            icon={Circle}
            trend="Pending"
          />
        </section>

        <section className="progress-panel">
          <div className="progress-heading">
            <div>
              <span className="section-eyebrow">YOUR PRODUCTIVITY</span>
              <h3>Task completion</h3>
            </div>
            <span className="progress-percentage">
              {tasks.length ? Math.round((completed / tasks.length) * 100) : 0}%
            </span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${tasks.length ? (completed / tasks.length) * 100 : 0}%`,
              }}
            />
          </div>
          <div className="progress-footer">
            <span>{completed} tasks completed</span>
            <span>{tasks.length - completed} remaining</span>
          </div>
        </section>

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">YOUR WORKSPACE</span>
              <h2>Recent tasks</h2>
              <p>Keep track of what needs your attention.</p>
            </div>
            <button className="text-button" onClick={() => setActivePage('My Tasks')}>
              View all <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="task-toolbar">
            <div className="filter-tabs">
              {['All', 'Todo', 'In Progress', 'Completed'].map((item) => (
                <button
                  key={item}
                  className={`filter-tab ${filter === item ? 'selected' : ''}`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <button className="icon-button filter-button" title="Filters">
              <Filter size={17} />
            </button>
          </div>

          <div className="task-table">
            <div className="task-table-header">
              <span>TASK</span>
              <span>STATUS</span>
              <span>PRIORITY</span>
              <span>DUE DATE</span>
              <span />
            </div>

            {filteredTasks.length ? filteredTasks.map((task) => (
              <div className="task-row" key={task.id}>
                <div className="task-name-cell">
                  <div className="task-checkbox">
                    {task.status === 'Completed' ? (
                      <CheckCircle2 size={17} />
                    ) : (
                      <Circle size={17} />
                    )}
                  </div>
                  <div className="task-details">
                    <span className={task.status === 'Completed' ? 'completed-title' : ''}>
                      {task.title}
                    </span>
                    <small>{task.project}</small>
                  </div>
                </div>
                <div><StatusBadge status={task.status} /></div>
                <div><PriorityBadge priority={task.priority} /></div>
                <div className="due-date">{task.due}</div>
                <button
                  className="icon-button row-menu"
                  title="Mark task complete"
                  onClick={() => setTasks((previous) =>
                    previous.map((item) =>
                      item.id === task.id
                        ? {
                            ...item,
                            status: item.status === 'Completed' ? 'Todo' : 'Completed',
                          }
                        : item
                    )
                  )}
                >
                  <MoreHorizontal size={18} />
                </button>
              </div>
            )) : (
              <div className="empty-state">
                No tasks found. Try changing your search or filter.
              </div>
            )}
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>DevTrack © 2026</span>
          <span>Made for focused work <span className="footer-heart">✦</span></span>
        </footer>
      </main>
    </>
  );
}

function PlaceholderPage({ title }) {
  return (
    <>
      <header className="topbar">
        <div className="breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-separator">/</span>
          <strong>{title}</strong>
        </div>
      </header>
      <main className="dashboard-content">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">DEVTRACK WORKSPACE</span>
            <h1>{title}</h1>
            <p>This section is coming soon. We're building it step by step.</p>
          </div>
        </div>
      </main>
    </>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState('Overview');
  const [collapsed, setCollapsed] = useState(false);
  const [tasks, setTasks] = useState(initialTasks);

  return (
    <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />
      <div className="main-area">
        {activePage === 'Overview' ? (
          <Dashboard
            tasks={tasks}
            setTasks={setTasks}
            setActivePage={setActivePage}
          />
        ) : (
          <PlaceholderPage title={activePage} />
        )}
      </div>
    </div>
  );
}
