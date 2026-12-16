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
    { name: 'contact', label: 'Contact', path: '/contacts/412' },
    { name: 'company', label: 'Company', path: '/companies/38' },
    { name: 'campaign-report', label: 'Broadcast report', path: '/campaigns/17' },
    { name: 'sequence-builder', label: 'Sequence builder', path: '/sequences/4/edit' },
    { name: 'leads', label: 'Lead inbox', path: '/leads' },
    { name: 'form-builder', label: 'Form builder', path: '/forms/2/edit' },
    { name: 'dashboard', label: 'Dashboard preview', path: '/dashboards/1' },
    { name: 'analytics', label: 'Analytics preview', path: '/analytics' },
    { name: 'branding', label: 'Branding preview', path: '/settings/branding' },
]
