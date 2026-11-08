import {
  siGo,
  siPython,
  siOpenjdk,
  siCplusplus,
  siJavascript,
  siReact,
  siThreedotjs,
  siFastapi,
  siGin,
  siGit,
  siGithub,
  siDocker,
  siLinux,
  siPostgresql,
  siMysql,
  siFirebase,
  siSupabase
} from "simple-icons";

const LOGO_MAP = {
  "go": siGo,
  "python": siPython,
  "java": siOpenjdk,
  "c++": siCplusplus,
  "javascript": siJavascript,
  "reactjs": siReact,
  "threejs": siThreedotjs,
  "fastapi": siFastapi,
  "gin-gorm": siGin,
  "git": siGit,
  "github": siGithub,
  "docker": siDocker,
  "linux": siLinux,
  "postgresql": siPostgresql,
  "mysql": siMysql,
  "firebase realtime": siFirebase,
  "supabase": siSupabase
};

function normalize(name) {
  return String(name).toLowerCase().trim();
}

export function logoFor(name) {
  const key = normalize(name);
  const icon = LOGO_MAP[key];
  if (!icon) return null;
  return {
    path: icon.path,
    title: icon.title || name
  };
}

export function hasLogo(name) {
  return logoFor(name) !== null;
}

export const SKILL_HIGHLIGHTS = [
  "Go",
  "Python",
  "JavaScript",
  "ReactJS",
  "Docker",
  "PostgreSQL",
  "Git",
  "Linux"
];