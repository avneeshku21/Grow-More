/**
 * policiesData.js
 * Single source of truth for all Animeria Institute policy content.
 * Import this wherever policy data is needed to avoid duplication.
 */

import { AlertTriangle, UserCheck, Clock, Award } from "lucide-react";

export const POLICIES = [
  {
    id: "refund",
    icon: AlertTriangle,
    iconColor: "#EF4444",
    title: "Refund & Cancellation Policy",
    keyHighlights: [
      { label: "Non-Refundable Fees", variant: "danger" },
      { label: "Online mode switch — no refund", variant: "danger" },
    ],
    points: [
      "All admissions are non-refundable.",
      "Once admission is confirmed, course fees will not be refunded under any circumstances, regardless of the number of classes attended.",
      "No refunds for personal reasons, relocation, job changes, health issues, change of plans, or any other reason.",
      "Students unable to attend physical classes due to relocation may request online interactive classes, subject to course and batch availability.",
      "Switching from offline to online mode does not qualify for a refund or fee deduction.",
    ],
  },
  {
    id: "admission",
    icon: UserCheck,
    iconColor: "#7B6CF6",
    title: "Admission & Registration Policy",
    keyHighlights: [
      { label: "Seat reserved for 14 days only", variant: "warning" },
      { label: "Genuine documents required", variant: "info" },
    ],
    points: [
      "Admission is confirmed only after receiving the initial registration token/fee and completing the official admission form.",
      "Registration reserves a seat in the selected batch for a maximum of 14 days from the announced batch start date.",
      "If students fail to join or complete documentation within 14 days, the institute may allocate their seats to waitlisted students.",
      "All submitted identity documents and academic certificates must be genuine and verifiable.",
    ],
  },
  {
    id: "attendance",
    icon: Clock,
    iconColor: "#F59E0B",
    title: "Attendance & Leave Policy",
    keyHighlights: [
      { label: "Minimum 80% attendance required", variant: "warning" },
      { label: "15+ consecutive absences = batch suspension", variant: "danger" },
    ],
    points: [
      "Minimum 80% attendance is mandatory for placement assistance and course certification eligibility.",
      "Planned leaves must be requested at least 2 days in advance through a written application or student portal addressed to the Center Manager.",
      "Medical certificates must be submitted after resuming classes in case of medical emergencies.",
      "Faculty may provide backup notes, recorded lectures, or compensatory lab sessions subject to availability.",
      "Unexcused absence exceeding 15 consecutive days without prior information may result in batch suspension.",
    ],
  },
  {
    id: "certification",
    icon: Award,
    iconColor: "#10B981",
    title: "Course Completion & Certification Policy",
    keyHighlights: [
      { label: "Certificate issued in 15–25 working days", variant: "info" },
      { label: "Tamper-proof Certificate Verification ID", variant: "success" },
    ],
    points: [
      "Students must complete all curriculum modules, submit assigned capstone projects, and clear the final practical assessment.",
      "All outstanding fees must be cleared before requesting certificate generation.",
      "Official certificates will be issued within 15–25 working days after course completion assessment.",
      "Each certificate includes a unique tamper-proof Certificate Verification ID.",
      "Certificates can be verified online 24/7 through the official Animeria portal.",
      "Digital QR-verified certificates will be sent directly to students' registered email addresses.",
    ],
  },
];
