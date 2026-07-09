"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      tiktokHandle: formData.get("tiktokHandle"),
      phone: formData.get("phone"),
      followersCount: formData.get("followersCount"),
      niche: formData.get("niche"),
    };

    try {
      const res = await fetch("/api/affiliates/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Erro ao cadastrar");
        return;
      }

      router.push("/cadastro/sucesso");
    } catch {
      setError("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-4">
      {error && (
        <p className="rounded-lg bg-red-100 px-4 py-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {error}
        </p>
      )}

      <Field label="Nome completo" name="name" required />
      <Field label="E-mail" name="email" type="email" required />
      <Field label="Senha" name="password" type="password" required minLength={8} />
      <Field label="@ do TikTok" name="tiktokHandle" placeholder="@seuusuario" required />
      <Field label="Telefone (opcional)" name="phone" type="tel" />
      <Field
        label="Número de seguidores"
        name="followersCount"
        type="number"
        min={0}
        required
      />
      <Field label="Nicho de conteúdo" name="niche" placeholder="Moda, games, humor..." required />

      <button
        type="submit"
        disabled={loading}
        className="mt-2 rounded-full bg-tiktok-pink px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {loading ? "Enviando..." : "Enviar cadastro"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  min,
  minLength,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  min?: number;
  minLength?: number;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="font-medium">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        min={min}
        minLength={minLength}
        className="rounded-lg border border-neutral-300 bg-white px-4 py-2 outline-none focus:border-tiktok-pink dark:border-neutral-700 dark:bg-neutral-900"
      />
    </label>
  );
}
