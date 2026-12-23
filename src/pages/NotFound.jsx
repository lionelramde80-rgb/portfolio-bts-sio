import { Link } from 'react-router-dom'
import { PageHeader, Section } from '../components/ui'

export default function NotFound() {
  return (
    <>
      <PageHeader kicker="Erreur 404" title="Page introuvable">
        Cette page n’existe pas ou a été déplacée.
      </PageHeader>
      <Section>
        <Link to="/" className="inline-flex rounded-md bg-dark px-5 py-3 font-semibold text-white">
          Retour à l’accueil
        </Link>
      </Section>
    </>
  )
}
