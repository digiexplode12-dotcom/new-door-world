import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Clock,
  Factory,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  DOOR_TYPE_OPTIONS,
} from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { LinkRollText, MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  preselectedDoorType: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  doorType?: string;
  message?: string;
}

export function ContactSection({ preselectedDoorType }: ContactSectionProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [doorType, setDoorType] = useState<string>(DOOR_TYPE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [activeMapTab, setActiveMapTab] = useState<'gallery' | 'factory'>('gallery');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    phone: string;
    doorType: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!mobileSheetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileSheetOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileSheetOpen]);

  useEffect(() => {
    if (!preselectedDoorType) return;
    const matched = DOOR_TYPE_OPTIONS.find(
      (opt) =>
        opt.toLowerCase() === preselectedDoorType.toLowerCase() ||
        opt.toLowerCase().includes(preselectedDoorType.toLowerCase()) ||
        preselectedDoorType.toLowerCase().includes(opt.toLowerCase().replace(' (chaukhat)', ''))
    );
    if (matched) {
      setDoorType(matched);
    } else {
      setMessage((prev) =>
        prev
          ? prev
          : `Interested in: ${preselectedDoorType}. Please share sizes and wholesale pricing.`
      );
    }
  }, [preselectedDoorType]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (minimum 2 characters).';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!doorType) {
      nextErrors.doorType = 'Please select a door category.';
    }
    if (message.trim().length < 8) {
      nextErrors.message =
        'Please share a short note on quantity, approximate size, or requirement.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({
      name: name.trim(),
      phone: phone.trim(),
      doorType,
      message: message.trim(),
    });
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-[76px] pb-16 mb-0 lg:py-40 bg-[#F1E8DA] text-[#0E0C0A] border-t border-[#B8733B]/20"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-10 items-end mb-8 lg:mb-20">
          <div className="lg:col-span-2">
            <span
              aria-hidden="true"
              className="type-section-num font-semibold text-stroke-teak opacity-65 block"
            >
              05
            </span>
          </div>

          <div className="lg:col-span-10">
            <p className="type-eyebrow text-[#B8733B] font-semibold mb-2.5 lg:mb-3">
              Master Gallery · Mohali &amp; Factory · Yamuna Nagar
            </p>
            <h2
              id="contact-heading"
              className="type-h2 font-semibold text-[#0E0C0A]"
            >
              Visit &amp; Enquire
            </h2>
          </div>
        </div>

        <div className="h-px w-full bg-[#B8733B]/25 mb-8 lg:mb-14" aria-hidden="true" />

        {/* 12-Col Asymmetric Split (Unboxed Architectural Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left 6 Cols: Master Gallery, Factory, Telephones, Email + Enquiry Form */}
          <div className="lg:col-span-6 space-y-8 lg:space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 pb-8 lg:pb-10 border-b border-[#B8733B]/25">
              {/* Master Gallery */}
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#B8733B] shrink-0 mt-0.5"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <p className="type-eyebrow text-[#B8733B] font-semibold">
                    {BUSINESS_INFO.masterGallery.label}
                  </p>
                  <p className="text-sm leading-relaxed text-[#0E0C0A]">
                    {BUSINESS_INFO.masterGallery.address}
                  </p>
                  <a
                    href={BUSINESS_INFO.masterGallery.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#0F3B33] hover:text-[#B8733B] transition-colors underline decoration-[#B8733B]/45 underline-offset-4 py-1"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#B8733B]" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              {/* Manufacturing Factory */}
              <div className="flex items-start gap-3.5">
                <Factory
                  className="w-5 h-5 text-[#B8733B] shrink-0 mt-0.5"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <p className="type-eyebrow text-[#B8733B] font-semibold">
                    {BUSINESS_INFO.manufacturingFactory.label}
                  </p>
                  <p className="text-sm leading-relaxed text-[#0E0C0A]">
                    {BUSINESS_INFO.manufacturingFactory.address}
                  </p>
                  <a
                    href={BUSINESS_INFO.manufacturingFactory.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#0F3B33] hover:text-[#B8733B] transition-colors underline decoration-[#B8733B]/45 underline-offset-4 py-1"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#B8733B]" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              {/* Landline & Mobile Numbers */}
              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-4 h-4 text-[#B8733B] shrink-0 mt-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <p className="type-eyebrow text-[#B8733B] font-semibold">
                    Telephone &amp; Mobile
                  </p>
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#8A7F73] block">
                      Landline
                    </span>
                    <a
                      href={BUSINESS_INFO.landline.href}
                      className="text-sm font-semibold text-[#0E0C0A] hover:text-[#B8733B] transition-colors tabular-nums inline-flex items-center min-h-[32px]"
                    >
                      {BUSINESS_INFO.landline.display}
                    </a>
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#8A7F73] block mb-0.5">
                      Mobile
                    </span>
                    <div className="flex flex-col gap-0.5">
                      {BUSINESS_INFO.mobileNumbers.map((num) => (
                        <a
                          key={num.href}
                          href={num.href}
                          className="text-sm font-semibold text-[#0E0C0A] hover:text-[#B8733B] transition-colors tabular-nums inline-flex items-center min-h-[30px]"
                        >
                          {num.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Official Email & Hours */}
              <div className="flex items-start gap-3.5">
                <Mail
                  className="w-4 h-4 text-[#B8733B] shrink-0 mt-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div className="space-y-3 min-w-0">
                  <div>
                    <p className="type-eyebrow text-[#B8733B] font-semibold mb-1">
                      Official Email
                    </p>
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="text-sm font-semibold text-[#0E0C0A] hover:text-[#B8733B] transition-colors break-all inline-flex items-center min-h-[32px]"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-2 pt-1 border-t border-[#B8733B]/20">
                    <Clock
                      className="w-3.5 h-3.5 text-[#B8733B] shrink-0 mt-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <p className="text-xs font-semibold text-[#0E0C0A]">
                      {BUSINESS_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div>
              <h3 className="type-h3 font-semibold text-[#0E0C0A] mb-2">
                Request Wholesale Quote
              </h3>
              <p className="type-body text-[#8A7F73] mb-8">
                Share door counts, dimensions, or hardware requirements for an accurate showroom estimate.
              </p>

              {submittedData ? (
                <motion.div
                  role="status"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="border border-[#B8733B]/45 bg-[#FBF8F3] p-6 sm:p-8 rounded-[4px]"
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-11 h-11 rounded-full bg-[#0F3B33] flex items-center justify-center shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 text-[#E6C98B]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M5 13l4 4L19 7"
                          initial={prefersReducedMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-display text-2xl font-semibold text-[#0E0C0A]">
                        Enquiry Prepared for {submittedData.name}
                      </h4>
                      <p className="text-sm text-[#8A7F73] mt-1 leading-relaxed">
                        Regarding{' '}
                        <span className="text-[#0E0C0A] font-medium">
                          {submittedData.doorType}
                        </span>
                        . Send directly to {BUSINESS_INFO.contactPerson} on WhatsApp for immediate wholesale pricing.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${BUSINESS_INFO.contactPerson}, my name is ${submittedData.name} (${submittedData.phone}). I am enquiring about ${submittedData.doorType}: ${submittedData.message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#0F3B33] hover:bg-[#1B5C4F] text-[#FBF8F3] text-xs uppercase tracking-[0.2em] font-semibold px-5 py-3.5 rounded-[4px] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#E6C98B]" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B8733B] hover:text-[#0E0C0A] cursor-pointer"
                    >
                      New Enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* MOBILE / TABLET (< 1024px): Non-overlapping Top Labels, 16px iOS-Safe Inputs, Custom Ivory Select & Bottom Sheet */}
                  <div className="lg:hidden space-y-6">
                    <div>
                      <label
                        htmlFor="mobile-enquiry-name"
                        className="block text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#B8733B] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="mobile-enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'mobile-name-error' : undefined}
                        className="w-full min-h-[52px] px-4 rounded-[4px] bg-[#FBF8F3] border border-[#F1E8DA] border-b-[#B8733B]/45 text-base text-[#0E0C0A] placeholder:text-[#8A7F73]/75 focus:outline-none focus:border-b-2 focus:border-b-[#B8733B] transition-colors"
                      />
                      {errors.name && (
                        <p id="mobile-name-error" className="text-xs text-[#9E2A2B] mt-1.5 font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="mobile-enquiry-phone"
                        className="block text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#B8733B] mb-2"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="mobile-enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        placeholder="e.g. 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'mobile-phone-error' : undefined}
                        className="w-full min-h-[52px] px-4 rounded-[4px] bg-[#FBF8F3] border border-[#F1E8DA] border-b-[#B8733B]/45 text-base text-[#0E0C0A] tabular-nums placeholder:text-[#8A7F73]/75 focus:outline-none focus:border-b-2 focus:border-b-[#B8733B] transition-colors"
                      />
                      {errors.phone && (
                        <p id="mobile-phone-error" className="text-xs text-[#9E2A2B] mt-1.5 font-medium">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <span
                        id="mobile-door-type-label"
                        className="block text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#B8733B] mb-2"
                      >
                        Door Type / Category
                      </span>
                      <button
                        type="button"
                        aria-labelledby="mobile-door-type-label"
                        aria-haspopup="listbox"
                        aria-expanded={mobileSheetOpen}
                        onClick={() => setMobileSheetOpen(true)}
                        className="w-full min-h-[52px] px-4 rounded-[4px] bg-[#FBF8F3] border border-[#F1E8DA] border-b-[#B8733B]/45 text-base text-[#0E0C0A] flex items-center justify-between gap-3 text-left focus:outline-none focus:border-b-2 focus:border-b-[#B8733B] cursor-pointer"
                      >
                        <span className="truncate font-medium">{doorType}</span>
                        <ChevronDown className="w-5 h-5 text-[#B8733B] shrink-0" aria-hidden="true" />
                      </button>
                    </div>

                    <div>
                      <label
                        htmlFor="mobile-enquiry-message"
                        className="block text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#B8733B] mb-2"
                      >
                        Quantity, Sizes &amp; Requirement
                      </label>
                      <textarea
                        id="mobile-enquiry-message"
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                        }}
                        placeholder="Door count, sizes (e.g. 84x36), timber finish or hardware needs..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'mobile-message-error' : undefined}
                        className="w-full min-h-[120px] p-4 rounded-[4px] bg-[#FBF8F3] border border-[#F1E8DA] border-b-[#B8733B]/45 text-base text-[#0E0C0A] placeholder:text-[#8A7F73]/75 focus:outline-none focus:border-b-2 focus:border-b-[#B8733B] transition-colors resize-y"
                      />
                      {errors.message && (
                        <p id="mobile-message-error" className="text-xs text-[#9E2A2B] mt-1.5 font-medium">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="w-full min-h-[52px] inline-flex items-center justify-center gap-3 bg-[#B8733B] active:bg-[#0E0C0A] text-[#FBF8F3] text-xs uppercase tracking-[0.22em] font-semibold px-7 rounded-[4px] transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-[#E6C98B]" aria-hidden="true" />
                        <span>Send Enquiry</span>
                      </button>
                    </div>
                  </div>

                  {/* DESKTOP (>= 1024px): Unchanged Floating Label Architectural Form */}
                  <div className="hidden lg:block space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="relative">
                        <input
                          id="enquiry-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                          }}
                          placeholder=" "
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                          className="peer w-full pt-5 pb-2.5 bg-transparent border-b border-[#0E0C0A]/25 text-sm text-[#0E0C0A] focus:outline-none"
                        />
                        <label
                          htmlFor="enquiry-name"
                          className="pointer-events-none absolute left-0 top-3.5 text-sm text-[#8A7F73] transition-all duration-200 peer-focus:top-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.22em] peer-focus:text-[#B8733B] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.22em] peer-[:not(:placeholder-shown)]:text-[#0E0C0A]"
                        >
                          Your Name
                        </label>
                        <motion.span
                          aria-hidden="true"
                          initial={false}
                          animate={{ scaleX: focusedField === 'name' ? 1 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="origin-left absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B8733B]"
                        />
                        {errors.name && (
                          <p id="name-error" className="text-xs text-red-700 mt-1.5 font-medium">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          id="enquiry-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onFocus={() => setFocusedField('phone')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                          }}
                          placeholder=" "
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                          className="peer w-full pt-5 pb-2.5 bg-transparent border-b border-[#0E0C0A]/25 text-sm text-[#0E0C0A] tabular-nums focus:outline-none"
                        />
                        <label
                          htmlFor="enquiry-phone"
                          className="pointer-events-none absolute left-0 top-3.5 text-sm text-[#8A7F73] transition-all duration-200 peer-focus:top-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.22em] peer-focus:text-[#B8733B] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.22em] peer-[:not(:placeholder-shown)]:text-[#0E0C0A]"
                        >
                          Phone / WhatsApp
                        </label>
                        <motion.span
                          aria-hidden="true"
                          initial={false}
                          animate={{ scaleX: focusedField === 'phone' ? 1 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="origin-left absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B8733B]"
                        />
                        {errors.phone && (
                          <p id="phone-error" className="text-xs text-red-700 mt-1.5 font-medium">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="relative">
                      <label
                        htmlFor="enquiry-door-type"
                        className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B8733B] mb-1"
                      >
                        Door Type / Category
                      </label>
                      <select
                        id="enquiry-door-type"
                        name="doorType"
                        value={doorType}
                        onFocus={() => setFocusedField('doorType')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setDoorType(e.target.value)}
                        className="w-full py-2.5 bg-transparent border-b border-[#0E0C0A]/25 text-sm text-[#0E0C0A] focus:outline-none"
                      >
                        {DOOR_TYPE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{ scaleX: focusedField === 'doorType' ? 1 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="origin-left absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B8733B]"
                      />
                    </div>

                    <div className="relative">
                      <textarea
                        id="enquiry-message"
                        name="message"
                        rows={3}
                        value={message}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                        }}
                        placeholder=" "
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className="peer w-full pt-6 pb-2 bg-transparent border-b border-[#0E0C0A]/25 text-sm text-[#0E0C0A] focus:outline-none resize-y"
                      />
                      <label
                        htmlFor="enquiry-message"
                        className="pointer-events-none absolute left-0 top-3.5 text-sm text-[#8A7F73] transition-all duration-200 peer-focus:top-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.22em] peer-focus:text-[#B8733B] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.22em] peer-[:not(:placeholder-shown)]:text-[#0E0C0A]"
                      >
                        Quantity, Sizes &amp; Requirement
                      </label>
                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{ scaleX: focusedField === 'message' ? 1 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="origin-left absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B8733B]"
                      />
                      {errors.message && (
                        <p id="message-error" className="text-xs text-red-700 mt-1.5 font-medium">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <MagneticButton
                        type="submit"
                        wrapperClassName="inline-block"
                        className="min-h-[48px] inline-flex items-center justify-center gap-3 bg-[#B8733B] hover:bg-[#0E0C0A] text-[#FBF8F3] text-xs uppercase tracking-[0.22em] font-semibold px-7 py-4 rounded-[4px] transition-colors duration-200 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                        <LinkRollText text="Send Enquiry" />
                      </MagneticButton>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right 6 Cols: Clean Framed Google Map with Master Gallery & Factory Switcher */}
          <div className="lg:col-span-6 space-y-5">
            <div
              role="tablist"
              aria-label="Map location selector"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeMapTab === 'gallery'}
                onClick={() => setActiveMapTab('gallery')}
                className={`min-h-[40px] px-4 py-2 rounded-[4px] text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer ${
                  activeMapTab === 'gallery'
                    ? 'bg-[#0E0C0A] text-[#E6C98B]'
                    : 'bg-[#FBF8F3] text-[#0E0C0A] border border-[#B8733B]/30 hover:border-[#B8733B]'
                }`}
              >
                Master Gallery · Mohali
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeMapTab === 'factory'}
                onClick={() => setActiveMapTab('factory')}
                className={`min-h-[40px] px-4 py-2 rounded-[4px] text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer ${
                  activeMapTab === 'factory'
                    ? 'bg-[#0E0C0A] text-[#E6C98B]'
                    : 'bg-[#FBF8F3] text-[#0E0C0A] border border-[#B8733B]/30 hover:border-[#B8733B]'
                }`}
              >
                Manufacturing Factory · Yamuna Nagar
              </button>
            </div>

            <div className="relative h-[300px] sm:h-[380px] lg:h-[460px] rounded-[4px] overflow-hidden border border-[#B8733B]/30 bg-[#E6C98B]/15">
              <iframe
                title={
                  activeMapTab === 'gallery'
                    ? 'Door World Master Gallery Map — Sector 82, JLPL, Mohali'
                    : 'Door World Manufacturing Factory Map — Pansra, Yamuna Nagar'
                }
                src={
                  activeMapTab === 'gallery'
                    ? BUSINESS_INFO.masterGallery.mapEmbedUrl
                    : BUSINESS_INFO.manufacturingFactory.mapEmbedUrl
                }
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="bg-[#FBF8F3] border border-[#B8733B]/25 rounded-[4px] p-4 flex flex-col justify-between gap-3">
                <div>
                  <p className="type-eyebrow text-[#B8733B] font-semibold mb-1">
                    {BUSINESS_INFO.masterGallery.label}
                  </p>
                  <p className="text-xs text-[#0E0C0A]/80 leading-relaxed">
                    {BUSINESS_INFO.masterGallery.address}
                  </p>
                </div>
                <MagneticButton
                  href={BUSINESS_INFO.masterGallery.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  wrapperClassName="w-full inline-block"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#0E0C0A] hover:bg-[#B8733B] text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                  <LinkRollText text="Get Directions" />
                </MagneticButton>
              </div>

              <div className="bg-[#FBF8F3] border border-[#B8733B]/25 rounded-[4px] p-4 flex flex-col justify-between gap-3">
                <div>
                  <p className="type-eyebrow text-[#B8733B] font-semibold mb-1">
                    {BUSINESS_INFO.manufacturingFactory.label}
                  </p>
                  <p className="text-xs text-[#0E0C0A]/80 leading-relaxed">
                    {BUSINESS_INFO.manufacturingFactory.address}
                  </p>
                </div>
                <MagneticButton
                  href={BUSINESS_INFO.manufacturingFactory.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  wrapperClassName="w-full inline-block"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#0F3B33] hover:bg-[#B8733B] text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                  <LinkRollText text="Get Directions" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Mobile/Tablet Door Category Bottom-Sheet Picker */}
      <AnimatePresence>
        {mobileSheetOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Select Door Type / Category"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileSheetOpen(false)}
            className="fixed inset-0 z-[90] bg-[#0E0C0A]/65 flex items-end lg:hidden"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { y: '100%' }}
              animate={{ y: 0 }}
              exit={prefersReducedMotion ? undefined : { y: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-[20px] bg-[#FBF8F3] text-[#0E0C0A] border-t border-[#E6C98B]/45 px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-[0_-16px_40px_rgba(0,0,0,0.28)] max-h-[75svh] overflow-y-auto no-scrollbar"
            >
              <div className="w-10 h-1 rounded-full bg-[#B8733B]/35 mx-auto mb-3" aria-hidden="true" />
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#F1E8DA]">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#B8733B]">
                  Select Door Category
                </p>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  aria-label="Close door category picker"
                  className="w-11 h-11 rounded-[4px] flex items-center justify-center text-[#0E0C0A] hover:bg-[#F1E8DA] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div role="listbox" aria-label="Door Type / Category" className="pt-2 space-y-1.5">
                {DOOR_TYPE_OPTIONS.map((option) => {
                  const isSelected = doorType === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        setDoorType(option);
                        setErrors((p) => ({ ...p, doorType: undefined }));
                        setMobileSheetOpen(false);
                      }}
                      className={`w-full min-h-[48px] px-4 py-3 rounded-[4px] flex items-center justify-between gap-3 text-left text-base font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#B8733B] text-[#FBF8F3]'
                          : 'bg-transparent text-[#0E0C0A] hover:bg-[#F1E8DA] active:bg-[#F1E8DA]'
                      }`}
                    >
                      <span>{option}</span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#FBF8F3] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
