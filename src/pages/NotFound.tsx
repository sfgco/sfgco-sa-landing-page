import { Button, Container, Divider, Logo, SkipLink } from '../components'
import { Footer, Header } from '../sections'
import { useLanguage } from '../i18n'

export function NotFound() {
  const { t, path } = useLanguage()
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" className="flex min-h-[60vh] items-center py-24">
        <Container>
          <Logo variant="mark" size={56} className="-ms-3.5" />
          <p className="mt-8 font-latin text-sm font-bold tracking-[0.2em] text-deep">
            {t.notFound.code}
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl">{t.notFound.title}</h1>
          <Divider className="mt-8 max-w-xs" />
          <p className="mt-8 max-w-xl text-lg text-slate">{t.notFound.text}</p>
          <Button to={path()} className="mt-10" size="lg">
            {t.notFound.back}
          </Button>
        </Container>
      </main>
      <Footer />
    </>
  )
}
