export interface SkillCategory {
  id: string;
  name: string;
  shortName?: string;
  title: string;
  description: string;
  context: string;
  technologies: string[];
  exploring?: string[];
}

export const skillCategories: SkillCategory[] = [
  { id: 'frontend', name: 'Frontend', title: 'Interfaces web', description: 'Des interfaces accessibles et adaptées à chaque écran.', context: 'Interfaces et composants', technologies: ['React', 'Next.js', 'Vue.js', 'JavaScript', 'TypeScript', 'Astro', 'HTML5', 'CSS', 'Tailwind CSS', 'Vite'] },
  { id: 'backend', name: 'Backend & APIs', title: 'Services et APIs', description: 'Logique métier, validation et échanges entre applications.', context: 'Services web', technologies: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'Python', 'Flask', 'REST API', 'JWT', 'Prisma', 'Eloquent ORM', 'Swagger / OpenAPI', 'Pydantic'] },
  { id: 'engineering', name: 'Software Engineering', shortName: 'Engineering', title: 'Conception logicielle', description: 'Structurer le code et faire évoluer les applications en équipe.', context: 'Conception et méthodes', technologies: ['Java', 'JavaFX', 'FXML', 'Scene Builder', 'Maven', 'POO', 'MVC', 'UML', 'Design Patterns', 'Architecture logicielle', 'Agile', 'Scrum', 'Kanban'] },
  { id: 'database', name: 'Database Engineering', shortName: 'Database', title: 'Données relationnelles', description: 'Modélisation, sécurité et performance des données.', context: 'Données et sécurité', technologies: ['PostgreSQL', 'MySQL', 'SQLite', 'SQL', 'Modélisation relationnelle', 'Migrations', 'Indexation', 'RBAC', 'Gestion des privilèges', 'Audit Oracle', 'Partitionnement LIST / RANGE', 'Optimisation des requêtes'] },
  { id: 'devops', name: 'DevOps & DevSecOps', shortName: 'DevOps', title: 'Livraison et sécurité', description: 'Automatiser les contrôles et la livraison du code.', context: 'CI/CD et qualité', technologies: ['Git', 'GitHub', 'Git Flow', 'GitHub Actions', 'GitLab', 'CI/CD', 'Docker', 'Docker Compose', 'Docker Hub', 'Trivy', 'Hadolint', 'Dependabot', 'Tests automatisés', 'GitHub Secrets', 'Quality Gates', 'YAML'] },
  { id: 'systems', name: 'Systems & Infrastructure', shortName: 'Systems', title: 'Systèmes et infrastructure', description: 'Administrer des serveurs et automatiser leur configuration.', context: 'Infrastructure', technologies: ['Linux', 'Ubuntu Server', 'Windows Server', 'VirtualBox', 'WSL2', 'Active Directory', 'AD DS', 'GPO', 'DNS', 'SSH', 'UFW', 'Ansible', 'Réseaux virtuels'], exploring: ['Kubernetes / K3s', 'Terraform', 'Helm', 'Prometheus', 'Grafana'] },
  { id: 'applied-ai', name: 'Applied AI & Data', shortName: 'AI & Data', title: 'IA appliquée et données', description: 'Intégrer des modèles et explorer les données dans des applications.', context: 'Intégration et exploration', technologies: ['Python', 'API LLM', 'Structured Outputs', 'Pydantic', 'OpenCV', 'Computer Vision', 'Pandas', 'Matplotlib'], exploring: ['LangChain', 'LangGraph', 'RAG', 'Systèmes multi-agents'] },
];
