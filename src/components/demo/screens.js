import { DashboardPhone, DashboardWindow } from './Dashboard'
import { MobilePhone, MobileWindow } from './Mobile'
import { SaasPhone, SaasWindow } from './Saas'
import { SystemPhone, SystemWindow } from './System'
import Site from './Web'

export const SCREENS = {
  mobile: { Phone: MobilePhone, Window: MobileWindow },
  web: { Phone: Site, Window: Site },
  dashboard: { Phone: DashboardPhone, Window: DashboardWindow },
  saas: { Phone: SaasPhone, Window: SaasWindow },
  system: { Phone: SystemPhone, Window: SystemWindow },
}
