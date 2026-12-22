import antigravityIcon from '../assets/tech-icons/antigravity.svg'
import claudecodeIcon from '../assets/tech-icons/claudecode.svg'
import codexIcon from '../assets/tech-icons/codex.svg'
import cursorIcon from '../assets/tech-icons/cursor.svg'
import dartIcon from '../assets/tech-icons/dart.svg'
import dockerIcon from '../assets/tech-icons/docker.svg'
import fastapiIcon from '../assets/tech-icons/fastapi.svg'
import flutterIcon from '../assets/tech-icons/flutter.svg'
import gitIcon from '../assets/tech-icons/git.svg'
import githubIcon from '../assets/tech-icons/github.svg'
import javaIcon from '../assets/tech-icons/java.svg'
import kiroIcon from '../assets/tech-icons/kiro.svg'
import langchainIcon from '../assets/tech-icons/langchain.svg'
import microsoftofficeIcon from '../assets/tech-icons/microsoftoffice.svg'
import mysqlIcon from '../assets/tech-icons/mysql.svg'
import opencvIcon from '../assets/tech-icons/opencv.svg'
import oracleIcon from '../assets/tech-icons/oracle.svg'
import postgresqlIcon from '../assets/tech-icons/postgresql.svg'
import postmanIcon from '../assets/tech-icons/postman.svg'
import powerbiIcon from '../assets/tech-icons/powerbi.svg'
import pythonIcon from '../assets/tech-icons/python.svg'
import pytorchIcon from '../assets/tech-icons/pytorch.svg'
import tableauIcon from '../assets/tech-icons/tableau.svg'
import tensorflowIcon from '../assets/tech-icons/tensorflow.svg'
import vscodeIcon from '../assets/tech-icons/vscode.svg'

export type TechIconId =
  | 'python'
  | 'java'
  | 'langchain'
  | 'fastapi'
  | 'pytorch'
  | 'tensorflow'
  | 'opencv'
  | 'flutter'
  | 'dart'
  | 'mysql'
  | 'postgresql'
  | 'oracle'
  | 'powerbi'
  | 'tableau'
  | 'microsoftoffice'
  | 'postman'
  | 'docker'
  | 'git'
  | 'github'
  | 'vscode'
  | 'cursor'
  | 'antigravity'
  | 'claudecode'
  | 'codex'
  | 'kiro'

const TECH_ICON_MAP: Record<TechIconId, string> = {
  python: pythonIcon,
  java: javaIcon,
  langchain: langchainIcon,
  fastapi: fastapiIcon,
  pytorch: pytorchIcon,
  tensorflow: tensorflowIcon,
  opencv: opencvIcon,
  flutter: flutterIcon,
  dart: dartIcon,
  mysql: mysqlIcon,
  postgresql: postgresqlIcon,
  oracle: oracleIcon,
  powerbi: powerbiIcon,
  tableau: tableauIcon,
  microsoftoffice: microsoftofficeIcon,
  postman: postmanIcon,
  docker: dockerIcon,
  git: gitIcon,
  github: githubIcon,
  vscode: vscodeIcon,
  cursor: cursorIcon,
  antigravity: antigravityIcon,
  claudecode: claudecodeIcon,
  codex: codexIcon,
  kiro: kiroIcon,
}

export function getTechIcon(iconId?: TechIconId): string | null {
  if (!iconId) return null
  return TECH_ICON_MAP[iconId] ?? null
}
