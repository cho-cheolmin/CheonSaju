import { HealthStatus } from "@/components/health-status";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <section className="text-center">
        <h1 className="text-5xl font-semibold tracking-tight">천사주</h1>
        <p className="mt-4 text-lg text-stone-600">당신의 운명을 이야기하다</p>
        <HealthStatus />
      </section>
    </main>
  );
}

