// Brand marks from simple-icons (CC0 1.0; the marks stay trademarks of their owners). Marks it
// lists under another licence (Android and Git are CC BY 3.0) are left out. Only the ones
// imported here reach the bundle. Keys are names as typed, lower case, letters and digits.
import {
  siAndroidstudio, siApple, siAppstore, siDart, siDocker, siFastlane, siFigma, siFirebase,
  siFlutter, siGithub, siGithubactions, siGitlab, siGooglemaps, siGoogleplay, siGraphql, siJira,
  siKotlin, siPostman, siSqlite, siSupabase, siSwift, siXcode,
} from 'simple-icons'

const brands = {
  androidstudio: siAndroidstudio, ios: siApple, apple: siApple, appstore: siAppstore,
  dart: siDart, docker: siDocker, fastlane: siFastlane, figma: siFigma, firebase: siFirebase,
  flutter: siFlutter, github: siGithub, githubactions: siGithubactions, gitlab: siGitlab,
  googlemaps: siGooglemaps, googleplay: siGoogleplay, graphql: siGraphql, jira: siJira, kotlin: siKotlin,
  postman: siPostman, sqlite: siSqlite, supabase: siSupabase, swift: siSwift, xcode: siXcode,
}

export const brandOf = (name) => brands[String(name ?? '').toLowerCase().replace(/[^a-z0-9]/g, '')] ?? null
