import Navigation from "@common/components/navigation"
import PolygonForm from "@lib/admin/scrapper"

export default function AdminPage() {
  return (
    <Navigation>
      <section>
        <PolygonForm />
      </section>
    </Navigation>
  )
}
