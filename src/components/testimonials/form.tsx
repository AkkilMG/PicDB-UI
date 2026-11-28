"use client"

import { useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { AlertCircle, Check, Loader2, Sparkles, User, MapPin, Building2, Instagram, Palette } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { StarRating } from "./star"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from "@/components/ui/alert-dialog"

interface TestimonialFormData {
  logo: string
  logoColor: string
  rating: number
  quote: string
  name: string
  username: string
  location: string
  company: string
}

const colorOptions = [
  { value: "text-blue-600", label: "Ocean Blue", color: "bg-blue-600" },
  { value: "text-red-600", label: "Crimson Red", color: "bg-red-600" },
  { value: "text-green-600", label: "Forest Green", color: "bg-green-600" },
  { value: "text-yellow-600", label: "Golden Yellow", color: "bg-yellow-600" },
  { value: "text-purple-600", label: "Royal Purple", color: "bg-purple-600" },
  { value: "text-pink-600", label: "Rose Pink", color: "bg-pink-600" },
  { value: "text-indigo-600", label: "Deep Indigo", color: "bg-indigo-600" },
  { value: "text-teal-600", label: "Teal", color: "bg-teal-600" },
]

export default function TestimonialForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [showThankYou, setShowThankYou] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    watch,
  } = useForm<TestimonialFormData>({
    defaultValues: {
      logo: "",
      logoColor: "text-blue-600",
      rating: 5,
      quote: "",
      name: "",
      username: "",
      location: "",
      company: "",
    },
  })

  const watchedRating = watch("rating")

  const onSubmit = async (data: TestimonialFormData) => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const response = await fetch("/api/v1/testimonials", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error("Failed to submit testimonial")

      setSubmitSuccess(true)
      setShowThankYou(true)
      reset()

      setTimeout(() => {
        setSubmitSuccess(false)
      }, 5000)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "An unknown error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  const nameProps = register("name", { required: "Name is required" })
  const locationProps = register("location", { required: "Location is required" })
  const companyProps = register("company")
  const usernameProps = register("username")
  const logoProps = register("logo")
  const quoteProps = register("quote", { required: "Your feedback is required" })

  return (
    <>
      <div className="space-y-6">
        <div className="space-y-3">
          {submitSuccess && (
            <Alert className="border-leaf/30 bg-leaf/10">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-leaf/15 text-leaf">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <AlertDescription className="font-medium text-ink">
                  Thank you! Your testimonial has been submitted successfully.
                </AlertDescription>
              </div>
            </Alert>
          )}

          {submitError && (
            <Alert className="border-red-200 bg-red-50">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                </span>
                <AlertDescription className="font-medium text-red-700">{submitError}</AlertDescription>
              </div>
            </Alert>
          )}
        </div>

        <div className="app-card p-5 sm:p-8 md:p-10">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="space-y-5 rounded-2xl border border-line bg-cream/70 p-5 text-center sm:p-8">
              <div className="flex items-center justify-center gap-2">
                <Sparkles className="h-4 w-4 text-amberAccent" />
                <Label className="text-base font-semibold text-ink">Rate Your Experience</Label>
                <Sparkles className="h-4 w-4 text-amberAccent" />
              </div>

              <Controller
                name="rating"
                control={control}
                render={({ field }) => <StarRating rating={field.value} onRatingChange={field.onChange} />}
              />

              <div className="text-sm font-medium text-mutedInk">
                {watchedRating === 5
                  ? "Outstanding!"
                  : watchedRating >= 4
                    ? "Great!"
                    : watchedRating >= 3
                      ? "Good!"
                      : watchedRating >= 2
                        ? "Okay"
                        : "Needs improvement"}
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="quote" className="flex items-center gap-2 text-base font-semibold text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <span>Share Your Story</span>
              </Label>
              <Textarea
                id="quote"
                placeholder="Tell us about your experience... (max 150 chars)"
                maxLength={150}
                className={`min-h-[140px] resize-none border-line bg-surface text-ink placeholder:text-mutedInk ${errors.quote ? "border-red-400" : ""}`}
                {...quoteProps}
              />
              {errors.quote && <p className="text-sm text-red-500">{errors.quote.message}</p>}
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <InputWithLabel
                id="name"
                label="Your Name"
                icon={<User className="h-4 w-4" />}
                error={errors.name}
                fieldProps={nameProps}
              />

              <InputWithLabel
                id="location"
                label="Location"
                icon={<MapPin className="h-4 w-4" />}
                error={errors.location}
                fieldProps={locationProps}
              />

              <InputWithLabel
                id="company"
                label="Company (optional)"
                icon={<Building2 className="h-4 w-4" />}
                fieldProps={companyProps}
              />

              <div className="space-y-2">
                <Label htmlFor="username" className="flex items-center gap-2 text-sm font-medium text-ink">
                  <Instagram className="h-4 w-4 text-mutedInk" />
                  <span>
                    Instagram <span className="text-xs text-mutedInk">(optional)</span>
                  </span>
                </Label>
                <div className="flex">
                  <span className="inline-flex items-center rounded-l-xl border border-r-0 border-line bg-cream px-3 text-sm font-medium text-mutedInk">
                    @
                  </span>
                  <Input
                    id="username"
                    className="rounded-l-none border-line bg-surface text-ink placeholder:text-mutedInk"
                    placeholder="username"
                    {...usernameProps}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 rounded-2xl border border-line bg-cream/70 p-5 md:grid-cols-2">
              <InputWithLabel
                id="logo"
                label="Company Logo Name (optional)"
                icon={<Sparkles className="h-4 w-4" />}
                fieldProps={logoProps}
              />
              <div className="space-y-2">
                <Label htmlFor="logoColor" className="flex items-center gap-2 text-sm font-medium text-ink">
                  <Palette className="h-4 w-4 text-mutedInk" />
                  <span>Logo Color Theme</span>
                </Label>
                <div className="grid grid-cols-4 gap-2">
                  {colorOptions.map((color) => (
                    <label key={color.value} className="cursor-pointer">
                      <input type="radio" value={color.value} className="sr-only" {...register("logoColor")} />
                      <div
                        className={`flex h-10 w-full items-center justify-center rounded-lg border-2 shadow-sm transition-all duration-200 hover:scale-105 ${color.color} ${
                          watch("logoColor") === color.value ? "border-ink" : "border-white"
                        }`}
                      >
                        <span className="rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white">
                          {color.label.split(" ")[0]}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <Button type="submit" disabled={isSubmitting} className="h-11 px-8 text-sm font-semibold">
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting Your Story...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    Share My Experience
                  </span>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
      <AlertDialog open={showThankYou} onOpenChange={setShowThankYou}>
        <AlertDialogContent className="rounded-2xl border-line bg-cream">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-leaf">Thank you!</AlertDialogTitle>
            <AlertDialogDescription className="text-ink-soft">
              Thank you for sharing your experience with us.
              <br />
              <span className="mt-2 block text-sm text-mutedInk">
                Your feedback will be reviewed and showcased on our homepage.
              </span>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              className="bg-ink text-bg transition-colors hover:bg-ink-soft"
              onClick={() => setShowThankYou(false)}
            >
              Okay
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

function InputWithLabel({ id, label, icon, error, fieldProps }: any) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="flex items-center gap-2 text-sm font-medium text-ink">
        <span className="text-mutedInk">{icon}</span>
        <span>{label}</span>
      </Label>
      <Input
        id={id}
        placeholder={label}
        className={`border-line bg-surface text-ink placeholder:text-mutedInk ${error ? "border-red-400" : ""}`}
        {...fieldProps}
      />
      {error && <p className="text-sm text-red-500">{error.message}</p>}
    </div>
  )
}
