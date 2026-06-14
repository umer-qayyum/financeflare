import { getCategories } from '@/lib/contentful/queries'
import { Navbar } from './Navbar'

export async function NavbarWrapper() {
  const categories = await getCategories()

  const navCategories = categories.map((cat) => ({
    label: cat.fields.name,
    href: `/category/${cat.fields.slug}`,
  }))

  return <Navbar categories={navCategories} />
}
