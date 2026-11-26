# Task 2: Responsive Student Profile Webpage (HTML5 & CSS3) — Execution & Testing Guide

## 1. Objective
Design a responsive student profile webpage for **Maurya Daksh R (Roll No. 66)** using HTML5, CSS Flexbox, CSS Grid, and Media Queries in a clean **White, Blue, and Green** theme.

## 2. How to Run & Examine
1. Open `TE-IT-A-66-DAKSH-MAURYA/TASK 2/CODE/index.html` in any modern web browser.
2. Open Developer Tools (`F12` or `Ctrl + Shift + I`) and toggle the **Device Toolbar** (`Ctrl + Shift + M`) to test Desktop (`1280px`), Tablet (`768px`), and Mobile (`375px`) viewports.

## 3. Test Scenarios & Expected Outcomes

| Scenario ID | Viewport / Action | Test Condition | Expected Outcome |
| :--- | :--- | :--- | :--- |
| **TC-01** | **Desktop View (`> 850px`)** | Open page on standard laptop screen | Header links align horizontally; Profile image sits beside bio; Education displays in a **3-column grid**; Skills & Achievements sit side-by-side (**2-column grid**). |
| **TC-02** | **Tablet View (`651px – 850px`)** | Resize viewport width to `768px` | Education cards stack into a **1-column grid**; Skills and Achievements stack vertically for readability without horizontal overflow. |
| **TC-03** | **Mobile View (`<= 650px`)** | Resize viewport width to `375px` (iPhone SE) | Navbar stacks brand above centered links; Profile hero centers avatar above text; Quick metadata collapses to 1 column. |
| **TC-04** | **Anchor Navigation** | Click `Education` or `Skills & Achievements` in sticky header | Page smoothly scrolls directly to the corresponding section while keeping the white/blue top navbar pinned. |

## 4. Screenshot Checklist for `PRINT OUT` Folder
1. Full-screen Desktop view showing Profile, Education, and Skills sections.
2. Mobile responsive view (`375px` width in DevTools) proving CSS Media Queries work properly.
