import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import {
  AboutPage,
  GenerativeLab,
  Home,
  NotFound,
  Page,
  PresetsPage,
  ProjectsPage,
  Studio,
} from './pages/lazyRoutes'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: (
          <Page>
            <Home />
          </Page>
        ),
      },
      {
        path: 'studio',
        element: (
          <Page>
            <Studio />
          </Page>
        ),
      },
      {
        path: 'generative',
        element: (
          <Page>
            <GenerativeLab />
          </Page>
        ),
      },
      {
        path: 'presets',
        element: (
          <Page>
            <PresetsPage />
          </Page>
        ),
      },
      {
        path: 'projects',
        element: (
          <Page>
            <ProjectsPage />
          </Page>
        ),
      },
      {
        path: 'about',
        element: (
          <Page>
            <AboutPage />
          </Page>
        ),
      },
      {
        path: '*',
        element: (
          <Page>
            <NotFound />
          </Page>
        ),
      },
    ],
  },
])
