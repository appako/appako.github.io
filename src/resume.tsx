import { FC } from 'react';
import { Details } from './views/details';
import { Download } from './views/download';
import { General } from './views/general';
import { PrintHeader } from './views/header';
import { Hobbies } from './views/hobbies';
import { Languages } from './views/languages';
import { Links } from './views/links';
import {
  SectionContent,
  SectionList,
  SectionName,
  SectionSubTitle,
  SectionTitle,
  SectionWrapper,
} from './views/section';
import { ContentWrapper } from './wrappers/content.wrapper';
import { MainWrapper } from './wrappers/main.wrapper';
import { PageWrapper } from './wrappers/page.wrapper';
import { Sidebar } from './wrappers/sidebar.wrapper';

const person = {
  firstName: 'Vladyslav',
  lastName: 'Koliesnikov',
  job: 'Senior Full Stack Developer',
  photo: 'photo.png',
};
const contacts = { country: 'Ukraine', phone: '+380 66 444 8780', email: 'appako2603@gmail.com' };
const links = ['https://appako.github.io', 'https://github.com/appako', 'https://linkedin.com/in/koliesnikov'];

export const Resume: FC = () => {
  return (
    <PageWrapper>
      <ContentWrapper>
        <Sidebar>
          <General {...person} />
          <Details {...contacts} />
          <Links links={links} />
          <Languages
            languages={[
              { name: 'Ukrainian (native)', level: 5 },
              { name: 'Russian (fluent)', level: 5 },
              { name: 'English (intermediate)', level: 2 },
            ]}
          />
          <Hobbies>Travel, Snowboarding, Hiking, Automotive & Motorcycling</Hobbies>
        </Sidebar>
        <MainWrapper>
          <PrintHeader
            {...person}
            {...contacts}
            links={links}
            languages="Ukrainian — native · Russian — fluent · English — intermediate"
          />
          <SectionWrapper>
            <SectionName>Profile</SectionName>
            <SectionContent>
              Senior Full Stack Developer with 10+ years of commercial experience building production web and mobile
              products with <strong>TypeScript, Node.js, NestJS, React and React Native</strong>. Owns features end to
              end, from database and API design, queues and integrations to mobile and web UI and CI/CD. Works daily
              with AI coding agents (Claude Code, MCP) in a spec → plan → implementation workflow. Most recently the
              sole backend developer of a consumer social app that grew from ~8k to ~27k active users. Background in
              embedded electronics, so I think about the whole system, from data to interface.
            </SectionContent>
          </SectionWrapper>

          <SectionWrapper>
            <SectionName>Core Skills</SectionName>
            <SectionContent>
              <strong>Backend:</strong> Node.js, NestJS, Express, Hono, tRPC, REST, GraphQL, WebSocket, SSE
            </SectionContent>
            <SectionContent>
              <strong>Data:</strong> PostgreSQL, MongoDB, MySQL, Redis, BullMQ, TypeORM, Drizzle
            </SectionContent>
            <SectionContent>
              <strong>Frontend & Mobile:</strong> React, React Native, Expo, Next.js, MobX, TanStack Query, Material UI,
              Tailwind, Leaflet
            </SectionContent>
            <SectionContent>
              <strong>Infrastructure:</strong> Docker, GitHub Actions, AWS, Azure, Sentry, OpenAPI + Orval
            </SectionContent>
            <SectionContent>
              <strong>Integrations:</strong> Amazon Creators API, Rakuten, WhatsApp Business, Google Maps, Firebase /
              FCM, Telegram Bot API, LiqPay, Slack, Crowdin
            </SectionContent>
          </SectionWrapper>

          <SectionWrapper>
            <SectionName>Experience</SectionName>
            <SectionTitle>Aromoshelf, Full Stack Developer (sole backend developer)</SectionTitle>
            <SectionSubTitle>September 2025 — Present</SectionSubTitle>
            <SectionContent>Social mobile app for fragrance collectors.</SectionContent>
            <SectionList>
              <li>
                • Designed the <strong>ranked feed</strong>: engagement-based scoring in a single PostgreSQL query,
                cursor pagination and a Recommended / Newest switch.
              </li>
              <li>
                • Moved Amazon and Rakuten affiliate calls to <strong>BullMQ</strong> with cluster-wide rate limits,
                priorities and a Redis cache; integrated Rakuten from scratch as a new revenue channel and migrated
                Amazon to the new Creators API, publishing both SDKs as internal npm packages.
              </li>
              <li>
                • Built a public <strong>SEO site</strong> on Next.js 16 with a NestJS API: ~16 page types, ISR,
                locales, sitemap and JSON-LD.
              </li>
              <li>
                • Built business analytics: cohort retention, churn and recovery in raw SQL (CTEs, FILTER), UGC metrics
                and a users-by-country map.
              </li>
              <li>
                • Built a pseudonymised analytics export of ~2.4M rows to Parquet on S3: HMAC-hashed IDs, one consistent
                REPEATABLE READ snapshot, keyset batching; plus a streaming “download my data” ZIP export.
              </li>
              <li>
                • Added @mentions, comment replies, push settings, moderation and CI/CD with GitHub Actions and Docker;
                built React Native features.
              </li>
            </SectionList>
            <SectionContent>
              <strong>Stack:</strong> TypeScript, NestJS, PostgreSQL, TypeORM, Redis, BullMQ, React Native, Next.js,
              MobX, Docker, AWS S3, Sentry
            </SectionContent>
          </SectionWrapper>

          <SectionWrapper>
            <SectionTitle>Healthy Mind Tech LTD, Full Stack Developer (part-time)</SectionTitle>
            <SectionSubTitle>December 2025 — September 2026</SectionSubTitle>
            <SectionContent>B2B mental-wellbeing screening platform in a Turborepo monorepo.</SectionContent>
            <SectionList>
              <li>
                • Implemented passwordless magic-link and Google / Facebook sign-in with <strong>better-auth</strong>,
                including group-based signup.
              </li>
              <li>
                • Built PDF result reports with <strong>react-pdf</strong> and transactional email templates with{' '}
                <strong>react-email</strong>.
              </li>
              <li>• Built group and research management in the manager app, and the paywall in the screening app.</li>
              <li>• Built the company website on Next.js and branded landing pages for enterprise clients.</li>
            </SectionList>
            <SectionContent>
              <strong>Stack:</strong> TypeScript, Expo, Tamagui, tRPC, Hono, Drizzle, PostgreSQL, Next.js, Tailwind
            </SectionContent>
          </SectionWrapper>

          <SectionWrapper>
            <SectionTitle>CodeTiburon, Full Stack Developer</SectionTitle>
            <SectionSubTitle>August 2022 — September 2025</SectionSubTitle>
            <SectionContent>
              <strong>Timeko</strong> — all-in-one recruitment and HR platform (messaging, interview scheduling,
              contacts, analytics) on NestJS microservices.
            </SectionContent>
            <SectionList>
              <li>
                • Added <strong>WhatsApp</strong> as a new candidate communication channel end to end: DB schema, a
                separate microservice with queues, and the full chat UI.
              </li>
              <li>
                • Introduced <strong>Orval</strong> to generate typed API clients from OpenAPI, first on the frontend
                and then for service-to-service calls.
              </li>
              <li>• Built the Timesheets module for multi-month part-time contracts.</li>
              <li>
                • Developed <strong>React</strong> web and <strong>React Native</strong> mobile features; worked with
                PostgreSQL, MongoDB, Redis / BullMQ, Google Maps, Docker and AWS.
              </li>
            </SectionList>
            <SectionContent>Other CodeTiburon projects:</SectionContent>
            <SectionList>
              <li>
                • <strong>AccountBox WhatsApp bot (2024):</strong> Node.js bot on Azure with MSAL auth, secrets in Key
                Vault, OpenTelemetry monitoring, Docker and Azure Pipelines.
              </li>
              <li>
                • <strong>Airbus Linkavie (2023):</strong> bootstrapped the new mobile web app: architecture, base
                services, MUI theme and search.
              </li>
            </SectionList>
            <SectionContent>
              <strong>Stack:</strong> TypeScript, React, React Native, NestJS, PostgreSQL, MongoDB, Redis, BullMQ, MobX,
              Redux, Material UI, Docker, AWS, Azure
            </SectionContent>
          </SectionWrapper>

          <SectionWrapper>
            <SectionTitle>SoftDrive, Full Stack Developer</SectionTitle>
            <SectionSubTitle>April 2016 — April 2022</SectionSubTitle>
            <SectionList>
              <li>
                • <strong>World I Love</strong> — social app with group chats and moderation: React Native, NestJS
                GraphQL, MongoDB.
              </li>
              <li>
                • <strong>SWS</strong> — online banking help desk: React, MobX.
              </li>
              <li>
                • <strong>Help-Ukr</strong> — open-source donations map for Ukraine: Next.js, Leaflet.
              </li>
              <li>
                • <strong>FeedMe Bot</strong> — Telegram food delivery with LiqPay payments: Node.js, MongoDB, React.
              </li>
              <li>
                • <strong>Poster Debit Card</strong> — cashless POS for festivals: React with SSR, Express, GraphQL.
              </li>
              <li>
                • <strong>Arendator</strong> — mall rental search with Google Maps: React, Express.
              </li>
            </SectionList>
          </SectionWrapper>
          <SectionWrapper>
            <SectionName>Projects</SectionName>
            <SectionTitle>Real-time object tracking</SectionTitle>
            <SectionSubTitle>2025 — 2026</SectionSubTitle>
            <SectionContent>
              NestJS telemetry over SSE with batched updates and KML / GeoJSON zones; a React map rendering thousands of
              moving objects with WebGL (deck.gl + MapLibre) and Leaflet, with position interpolation and a virtualised
              list.{' '}
              <a href="https://github.com/appako/tracking" className="underline">
                github.com/appako/tracking
              </a>
            </SectionContent>
          </SectionWrapper>

          <SectionWrapper>
            <SectionName>Electronics & Embedded — SoftDrive</SectionName>
            <SectionSubTitle>2012 — 2016 · Part-time, alongside university studies</SectionSubTitle>
            <SectionContent>
              <strong>PCB</strong> design in <strong>Altium Designer</strong> and small-batch manufacturing;{' '}
              <strong>C firmware for Arduino, STM32 and ESP</strong>; <strong>UART, I²C and SPI</strong> communication
              with peripherals.
            </SectionContent>
          </SectionWrapper>

          <SectionWrapper>
            <SectionName>Education</SectionName>
            <SectionTitle>Master, Oles Honchar Dnipro National University, Dnipro</SectionTitle>
            <SectionSubTitle>September 2010 — February 2016</SectionSubTitle>
            <SectionContent>Telecommunications and radio electronic devices</SectionContent>
          </SectionWrapper>
        </MainWrapper>
      </ContentWrapper>
      <Download />
    </PageWrapper>
  );
};
