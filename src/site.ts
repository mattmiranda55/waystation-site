import { ref } from 'vue'

export const repo = 'https://github.com/mattmiranda55/waystation'
export const docs = (file: string) => `${repo}/blob/master/docs/${file}`

const screenshotHost = 'https://lava.mattmiranda.dev/waystation'

export const isDark = ref(document.documentElement.classList.contains('dark'))

export function toggleTheme() {
    isDark.value = !isDark.value
    document.documentElement.classList.toggle('dark', isDark.value)
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

export const screenshot = (name: string) => `${screenshotHost}/${name}-${isDark.value ? 'dark' : 'light'}.png`

export const screens = [
    { name: 'contacts', label: 'Contacts', path: '/contacts' },
    { name: 'contact', label: 'Contact', path: '/contacts/1389' },
    { name: 'company', label: 'Company', path: '/companies/16' },
    { name: 'campaign-report', label: 'Broadcast report', path: '/broadcasts/13' },
    { name: 'drip-builder', label: 'Drip campaign editor', path: '/drip-campaigns/1/edit' },
    { name: 'drip-report', label: 'Drip campaign report', path: '/drip-campaigns/1' },
    { name: 'sequence-builder', label: 'Sequence builder', path: '/sequences/1/edit' },
    { name: 'sequence-report', label: 'Sequence report', path: '/sequences/1' },
    { name: 'sales-templates', label: 'Sales templates', path: '/sales-templates' },
    { name: 'leads', label: 'Lead inbox', path: '/leads' },
    { name: 'form-builder', label: 'Form builder', path: '/forms/1/edit' },
    { name: 'dashboard', label: 'Dashboard', path: '/dashboards/1' },
    { name: 'analytics', label: 'Analytics', path: '/analytics' },
    { name: 'branding', label: 'Branding', path: '/settings/branding' },
]
