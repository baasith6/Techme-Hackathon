export interface StudyPlanMilestone {
	name: string;
	topics: string[];
}

export interface StudyPlan {
	milestones: StudyPlanMilestone[];
}

// Fallback templates for when API fails
const FALLBACK_PLANS: Record<string, StudyPlan> = {
	python: {
		milestones: [
			{
				name: 'Python Basics',
				topics: [
					'Variables & Data Types (int, float, string, bool)',
					'Control Flow (if/else, for/while loops)',
					'Functions & Parameters',
					'Lists, Dictionaries & Tuples'
				]
			},
			{
				name: 'Object-Oriented Programming',
				topics: ['Classes & Objects', 'Inheritance & Polymorphism', 'Encapsulation & Abstraction', 'Method Overriding']
			},
			{
				name: 'File Handling & Modules',
				topics: ['File I/O Operations', 'Import/Export Modules', 'Standard Library Usage', 'Error Handling (try/except)']
			},
			{
				name: 'Advanced Python',
				topics: ['Decorators & Generators', 'Context Managers (with statement)', 'Async/Await Programming', 'List Comprehensions & Lambda Functions']
			}
		]
	},
	react: {
		milestones: [
			{
				name: 'React Fundamentals',
				topics: ['JSX Syntax & Expressions', 'Functional Components', 'Props & Prop Types', 'State with useState Hook']
			},
			{
				name: 'Hooks & State Management',
				topics: ['useState & useEffect Hooks', 'Custom Hooks Creation', 'Context API for Global State', 'useReducer Hook']
			},
			{
				name: 'Routing & Navigation',
				topics: ['React Router Setup', 'Route Configuration', 'Navigation & Link Components', 'Protected Routes & Authentication']
			},
			{
				name: 'Advanced React Patterns',
				topics: ['Performance Optimization (memo, useMemo)', 'Component Testing (Jest, React Testing Library)', 'State Management (Redux/Zustand)', 'Error Boundaries & Suspense']
			}
		]
	},
	javascript: {
		milestones: [
			{
				name: 'JavaScript Fundamentals',
				topics: [
					'Variables (var, let, const) & Data Types',
					'Functions (declarations, expressions, arrow)',
					'Arrays & Objects Manipulation',
					'DOM Manipulation & Event Handling'
				]
			},
			{
				name: 'ES6+ Modern Features',
				topics: [
					'Arrow Functions & Template Literals',
					'Destructuring (arrays & objects)',
					'Promises & Fetch API',
					'Async/Await Syntax'
				]
			},
			{
				name: 'Advanced JavaScript',
				topics: ['Closures & Scope', 'Prototypes & Inheritance', 'Event Loop & Callbacks', 'ES6 Modules (import/export)']
			}
		]
	},
	dotnet: {
		milestones: [
			{
				name: 'C# Language Fundamentals',
				topics: [
					'C# Syntax & Data Types (int, string, bool, etc.)',
					'Control Flow (if/else, switch, loops)',
					'Classes, Objects & Methods',
					'Properties & Access Modifiers'
				]
			},
			{
				name: '.NET Framework & Core',
				topics: [
					'.NET Framework vs .NET Core vs .NET 5+',
					'NuGet Package Management',
					'Project Structure & .csproj Files',
					'Common Language Runtime (CLR)'
				]
			},
			{
				name: 'Object-Oriented Programming',
				topics: [
					'Inheritance & Polymorphism',
					'Interfaces & Abstract Classes',
					'Encapsulation & Abstraction',
					'Exception Handling (try/catch/finally)'
				]
			},
			{
				name: 'ASP.NET Core Web Development',
				topics: [
					'ASP.NET Core MVC Pattern',
					'Controllers & Actions',
					'Razor Views & ViewModels',
					'Routing & Middleware'
				]
			},
			{
				name: 'Data Access & Entity Framework',
				topics: [
					'Entity Framework Core Setup',
					'Database Migrations',
					'LINQ Queries',
					'Repository Pattern'
				]
			},
			{
				name: 'Advanced .NET Concepts',
				topics: [
					'Dependency Injection & IoC Container',
					'Async/Await Programming',
					'RESTful API Development',
					'Authentication & Authorization'
				]
			}
		]
	},
	'c#': {
		milestones: [
			{
				name: 'C# Language Fundamentals',
				topics: [
					'C# Syntax & Data Types (int, string, bool, etc.)',
					'Control Flow (if/else, switch, loops)',
					'Classes, Objects & Methods',
					'Properties & Access Modifiers'
				]
			},
			{
				name: '.NET Framework & Core',
				topics: [
					'.NET Framework vs .NET Core vs .NET 5+',
					'NuGet Package Management',
					'Project Structure & .csproj Files',
					'Common Language Runtime (CLR)'
				]
			},
			{
				name: 'Object-Oriented Programming',
				topics: [
					'Inheritance & Polymorphism',
					'Interfaces & Abstract Classes',
					'Encapsulation & Abstraction',
					'Exception Handling (try/catch/finally)'
				]
			},
			{
				name: 'ASP.NET Core Web Development',
				topics: [
					'ASP.NET Core MVC Pattern',
					'Controllers & Actions',
					'Razor Views & ViewModels',
					'Routing & Middleware'
				]
			},
			{
				name: 'Data Access & Entity Framework',
				topics: [
					'Entity Framework Core Setup',
					'Database Migrations',
					'LINQ Queries',
					'Repository Pattern'
				]
			},
			{
				name: 'Advanced .NET Concepts',
				topics: [
					'Dependency Injection & IoC Container',
					'Async/Await Programming',
					'RESTful API Development',
					'Authentication & Authorization'
				]
			}
		]
	},
	'asp.net': {
		milestones: [
			{
				name: 'ASP.NET Core Basics',
				topics: [
					'ASP.NET Core Project Setup',
					'MVC Pattern & Architecture',
					'Controllers & Action Methods',
					'Razor Views & ViewModels'
				]
			},
			{
				name: 'Routing & Middleware',
				topics: [
					'Route Configuration',
					'Custom Middleware',
					'Request Pipeline',
					'URL Routing Patterns'
				]
			},
			{
				name: 'Data Access',
				topics: [
					'Entity Framework Core',
					'Database Migrations',
					'LINQ Queries',
					'Repository & Unit of Work Pattern'
				]
			},
			{
				name: 'Advanced Features',
				topics: [
					'Dependency Injection',
					'Authentication & Authorization',
					'API Development (RESTful)',
					'SignalR Real-time Communication'
				]
			}
		]
	}
};

export async function generateStudyPlan(skillName: string): Promise<StudyPlan> {
	try {
		const response = await fetch('/api/generate-study-plan', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({ skillName })
		});

		if (!response.ok) {
			const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
			console.error('API request failed:', response.status, errorData);
			throw new Error(`API request failed: ${errorData.error || response.statusText}`);
		}

		const plan = await response.json();
		console.log('AI generated plan:', plan);
		return plan;
	} catch (error: any) {
		console.error('AI generation failed - NO FALLBACK:', error);
		// Commented out fallback for debugging
		// return getFallbackPlan(skillName);
		throw error; // Re-throw to see the actual error
	}
}

function getFallbackPlan(skillName: string): StudyPlan {
	const normalized = skillName.toLowerCase().trim();

	// Check for .NET variations first
	if (normalized.includes('dotnet') || normalized.includes('.net') || normalized === 'dotnet' || normalized === '.net') {
		return FALLBACK_PLANS.dotnet;
	}
	if (normalized.includes('c#') || normalized.includes('csharp') || normalized === 'c#' || normalized === 'csharp') {
		return FALLBACK_PLANS['c#'] || FALLBACK_PLANS.dotnet;
	}
	if (normalized.includes('asp.net') || normalized.includes('aspnet')) {
		return FALLBACK_PLANS['asp.net'] || FALLBACK_PLANS.dotnet;
	}

	// Check for partial matches
	for (const [key, plan] of Object.entries(FALLBACK_PLANS)) {
		if (normalized.includes(key) || key.includes(normalized)) {
			return plan;
		}
	}

	// Default generic plan - make it more specific
	return {
		milestones: [
			{
				name: 'Getting Started',
				topics: ['Installation & Setup', 'First Project', 'Basic Syntax & Structure']
			},
			{
				name: 'Core Features',
				topics: ['Key Concepts & Fundamentals', 'Essential Functions & Methods', 'Common Patterns & Techniques']
			},
			{
				name: 'Practical Application',
				topics: ['Real-world Projects', 'Best Practices & Optimization', 'Troubleshooting & Debugging']
			}
		]
	};
}

