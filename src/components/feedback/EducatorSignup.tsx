"use client";

import { HoneypotField, useMessageForm } from "./useMessageForm";

const INPUT_CLASS = "rounded-md border border-foreground/20 bg-background px-3 py-2";

/** The "tell me you're using it" form on /educators. */
export function EducatorSignup() {
  const { status, error, handleSubmit } = useMessageForm((field) => ({
    type: "educator",
    name: field("name"),
    email: field("email"),
    organization: field("organization"),
    course: field("course"),
    students: field("students"),
    message: field("message"),
  }));

  if (status === "success") {
    return (
      <p className="rounded-md bg-success/10 p-4 text-sm">
        Спасибо! Мне очень приятно знать, что курс используется на занятиях.
        Я отвечу, если вы задали вопрос.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <HoneypotField />
      <label className="grid gap-1 text-sm">
        <span>Ваше имя (необязательно)</span>
        <input type="text" name="name" maxLength={100} className={INPUT_CLASS} />
      </label>
      <label className="grid gap-1 text-sm">
        <span>Ваш email</span>
        <input type="email" name="email" required maxLength={200} className={INPUT_CLASS} />
      </label>
      <label className="grid gap-1 text-sm">
        <span>Школа, вуз или организация</span>
        <input type="text" name="organization" required maxLength={200} className={INPUT_CLASS} />
      </label>
      <label className="grid gap-1 text-sm">
        <span>Курс / предмет</span>
        <input type="text" name="course" required maxLength={200} className={INPUT_CLASS} />
      </label>
      <label className="grid gap-1 text-sm sm:col-span-2">
        <span>Примерно сколько учеников? (необязательно)</span>
        <input type="text" name="students" maxLength={50} className={`${INPUT_CLASS} sm:max-w-48`} />
      </label>
      <label className="grid gap-1 text-sm sm:col-span-2">
        <span>Что-нибудь ещё? (необязательно)</span>
        <textarea name="message" maxLength={5000} rows={3} className={INPUT_CLASS} />
      </label>
      {status === "error" && error && (
        <p className="text-sm text-warning sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-background disabled:opacity-60"
        >
          {status === "submitting" ? "Отправка…" : "Отправить"}
        </button>
      </div>
    </form>
  );
}
