import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

const API_KEY = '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';
const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
// Using gpt-4-turbo - you can change to: claude-3-sonnet, gpt-4, gpt-3.5-turbo, etc.
const MODEL = 'gpt-4-turbo';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const { skillName } = await request.json();
		console.log('API called with skillName:', skillName);

		if (!skillName) {
			return json({ error: 'Skill name required' }, { status: 400 });
		}

		if (!API_KEY) {
			console.error('API_KEY is missing!');
			return json({ error: 'API key not configured' }, { status: 500 });
		}

		console.log('Using OpenRouter API with model:', MODEL);

		// Generic terms to reject
		const GENERIC_TERMS = [
			'basics',
			'core concepts',
			'getting started',
			'fundamentals',
			'advanced concepts',
			'best practices',
			'common patterns',
			'key concepts',
			'essential functions',
			'real-world projects',
			'troubleshooting',
			'debugging',
			'optimization',
			'installation & setup',
			'first project',
			'basic syntax & structure',
			'core features',
			'practical application'
		];

		function containsGenericTerms(text: string): boolean {
			const lower = text.toLowerCase();
			return GENERIC_TERMS.some((term) => lower.includes(term));
		}

		function validatePlan(plan: any): boolean {
			if (!plan.milestones || !Array.isArray(plan.milestones)) {
				return false;
			}

			for (const milestone of plan.milestones) {
				if (containsGenericTerms(milestone.name)) {
					return false;
				}
				if (!milestone.topics || !Array.isArray(milestone.topics)) {
					return false;
				}
				for (const topic of milestone.topics) {
					if (containsGenericTerms(topic)) {
						return false;
					}
				}
			}
			return true;
		}

		const prompt = `You are an expert learning path creator for "${skillName}". Create a comprehensive, highly specific study plan.

CRITICAL RULES - FOLLOW STRICTLY:
1. NEVER use these generic terms: "Basics", "Core Concepts", "Getting Started", "Fundamentals", "Advanced Concepts", "Best Practices", "Common Patterns", "Key Concepts", "Essential Functions", "Real-world Projects", "Troubleshooting", "Debugging", "Optimization"
2. EVERY topic must be specific to ${skillName} and mention concrete skills/concepts
3. Topics should be actionable checkboxes - things you can actually learn and complete
4. Use specific terminology from ${skillName} ecosystem
5. Each topic should be a concrete skill, feature, tool, or concept unique to ${skillName}

For "${skillName}", generate topics that are:
- Specific features, tools, or concepts unique to ${skillName}
- Concrete skills that can be demonstrated
- Named after actual ${skillName} components, methods, patterns, or technologies

Return a JSON object with this exact structure:
{
  "milestones": [
    {
      "name": "Milestone name (specific to ${skillName})",
      "topics": ["Specific Topic 1", "Specific Topic 2", "Specific Topic 3"]
    }
  ]
}

Create 4-6 milestones, each with 3-5 topics.

EXAMPLES OF GOOD TOPICS:
For Python: "Variables & Data Types (int, float, string)", "Control Flow (if/else, loops)", "Functions & Parameters", "Lists & Dictionaries"
For React: "JSX Syntax & Expressions", "useState Hook", "Component Props & PropTypes", "Event Handling"
For .NET: "C# Syntax & Data Types", "ASP.NET Core MVC Controllers", "Entity Framework Core Migrations", "Dependency Injection"
For Node.js: "npm Package Management", "Express.js Routing", "Middleware Functions", "RESTful API Design"
For Java: "Java Classes & Objects", "Spring Framework Dependency Injection", "JPA/Hibernate ORM", "Maven Build Tool"

EXAMPLES OF BAD TOPICS (REJECTED):
❌ "Basics", "Core Concepts", "Getting Started", "Fundamentals"
❌ "Key Concepts & Fundamentals", "Essential Functions & Methods"
❌ "Best Practices & Optimization", "Common Patterns & Techniques"
❌ "Real-world Projects", "Troubleshooting & Debugging"

If you generate any generic topics, the response will be rejected. Be specific to ${skillName}.

Return ONLY valid JSON, no markdown, no code blocks, no explanations.`;

		console.log('Calling OpenRouter API...');
		
		const openRouterResponse = await fetch(OPENROUTER_API_URL, {
			method: 'POST',
			headers: {
				'Authorization': `Bearer ${API_KEY}`,
				'Content-Type': 'application/json',
				'HTTP-Referer': 'https://skillsprout.app', // Optional: for analytics
				'X-Title': 'SkillSprout' // Optional: for analytics
			},
			body: JSON.stringify({
				model: MODEL,
				messages: [
					{
						role: 'user',
						content: prompt
					}
				],
				temperature: 0.7,
				max_tokens: 2000
			})
		});

		if (!openRouterResponse.ok) {
			const errorData = await openRouterResponse.json().catch(() => ({ error: 'Unknown error' }));
			console.error('OpenRouter API error:', errorData);
			throw new Error(`OpenRouter API error: ${errorData.error?.message || openRouterResponse.statusText}`);
		}

		const openRouterData = await openRouterResponse.json();
		console.log('OpenRouter response:', JSON.stringify(openRouterData, null, 2));
		
		const text = openRouterData.choices?.[0]?.message?.content;
		if (!text) {
			throw new Error('No response content from OpenRouter API');
		}
		
		console.log('Raw AI response:', text.substring(0, 200) + '...');

		// Clean JSON response
		let jsonText = text.trim();
		jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
		
		// Remove any leading/trailing whitespace or markdown
		if (jsonText.startsWith('{')) {
			const endIndex = jsonText.lastIndexOf('}');
			if (endIndex > 0) {
				jsonText = jsonText.substring(0, endIndex + 1);
			}
		}

		console.log('Cleaned JSON text:', jsonText.substring(0, 200) + '...');
		const plan = JSON.parse(jsonText);
		console.log('Parsed plan:', JSON.stringify(plan, null, 2));

		// Validate structure
		if (!plan.milestones || !Array.isArray(plan.milestones)) {
			throw new Error('Invalid response structure');
		}

		// Validate no generic terms - retry once if found
		if (!validatePlan(plan)) {
			console.warn('Response contains generic terms:', JSON.stringify(plan, null, 2));
			console.warn('Retrying with stricter prompt...');
			
			// Retry with even stricter prompt
			const strictPrompt = `Create a study plan for "${skillName}". 

ABSOLUTELY FORBIDDEN WORDS (do not use these anywhere):
"Basics", "Core Concepts", "Getting Started", "Fundamentals", "Advanced Concepts", "Best Practices", "Common Patterns", "Key Concepts", "Essential Functions", "Real-world Projects", "Troubleshooting", "Debugging", "Optimization", "Installation & Setup", "First Project", "Basic Syntax"

REQUIRED: Every topic must be a specific ${skillName} feature, tool, method, or concept. Use actual ${skillName} terminology.

Return JSON only:
{
  "milestones": [
    {
      "name": "Specific milestone name",
      "topics": ["Specific topic 1", "Specific topic 2"]
    }
  ]
}`;

			console.log('Retrying with OpenRouter API...');
			const retryResponse = await fetch(OPENROUTER_API_URL, {
				method: 'POST',
				headers: {
					'Authorization': `Bearer ${API_KEY}`,
					'Content-Type': 'application/json',
					'HTTP-Referer': 'https://skillsprout.app',
					'X-Title': 'SkillSprout'
				},
				body: JSON.stringify({
					model: MODEL,
					messages: [
						{
							role: 'user',
							content: strictPrompt
						}
					],
					temperature: 0.7,
					max_tokens: 2000
				})
			});

			if (!retryResponse.ok) {
				throw new Error('Retry request failed');
			}

			const retryData = await retryResponse.json();
			let retryText = retryData.choices?.[0]?.message?.content?.trim();
			if (!retryText) {
				throw new Error('No response content from retry');
			}
			retryText = retryText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
			
			if (retryText.startsWith('{')) {
				const endIndex = retryText.lastIndexOf('}');
				if (endIndex > 0) {
					retryText = retryText.substring(0, endIndex + 1);
				}
			}

			const retryPlan = JSON.parse(retryText);
			
			if (!validatePlan(retryPlan)) {
				throw new Error('AI generated generic topics. Please try again or create manually.');
			}
			
			return json(retryPlan);
		}

		return json(plan);
	} catch (error: any) {
		console.error('AI generation error - FULL ERROR:', error);
		console.error('Error message:', error.message);
		console.error('Error stack:', error.stack);
		return json(
			{ 
				error: error.message || 'Failed to generate study plan',
				details: error.toString()
			},
			{ status: 500 }
		);
	}
};

