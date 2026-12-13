# LabKit — Lab Equipment Borrowing & Tracking System

LabKit is a responsive web application for managing electronics and hardware lab inventory. Students can browse live equipment availability, submit validated borrow requests, and track or cancel pending requests, while lab staff can approve/reject requests, record returns, and track overdue fines without requiring login.

## Completed Features

### Core Requirements
- **A. Equipment List (`01. Equipment`)**
  - 12 seeded lab instruments across 5 categories (*Microcontrollers*, *Sensors*, *Test & Measurement*, *Actuators & Power*, *Tools & Prototyping*) with name, category, specs, total units, and available units.
  - Real-time search by name/ID/category, category filter tabs, and an **Available Only** toggle.
  - Items with `0` available units are marked **Out of Stock** and blocked from borrowing.
- **B. Borrow Request (`02. Request`)**
  - Captures student name, roll number, equipment item, quantity, borrow date, and return date with inline validation and clear error/success feedback.
  - Enforces:
    - Non-empty, valid inputs.
    - Maximum **2 units** per item per request, never exceeding available stock.
    - Borrow date cannot be in the past (checked against the configured **Today's Date**).
    - Return date must be **0 to 7 days** after the borrow date.
    - Maximum **3 active requests** (`Pending` or `Approved`) per student roll number.
    - Blocks duplicate active (`Pending` or `Approved`) requests for the same item by the same student.
- **C. My Requests (`03. My Requests`)**
  - Displays request ID, student details, item, quantity, borrow/return dates, returned date, status (`Pending`, `Approved`, `Overdue`, `Rejected`, `Returned`, `Cancelled`), and fine amount.
  - Supports filtering by student roll number or viewing all requests.
  - Allows cancellation only while status is `Pending`.
- **D. Lab Desk (`04. Lab Desk`)**
  - Open-access staff console (no login required) with status queue filters (`All`, `Pending`, `Approved`, `Overdue`, `Returned`, `Rejected`, `Cancelled`) and search.
  - **Approve** deducts available stock and blocks approval if available units are insufficient.
  - **Reject** marks a pending request as `Rejected` without modifying stock.
  - **Mark Returned** restores available stock and locks in the calculated fine.
- **E. Overdue, Fines & Persistence**
  - Automatically flags `Approved` requests as **Overdue** when **Today's Date** is past the return date.
  - Computes late fines at **Rs. 10 per day late** and preserves the final fine on the request record after return.
  - Includes a persistent **Today's Date Setting** bar (`date` picker and `-1 Day`, `+1 Day`, `+3 Days`, `+7 Days`, `Reset Today` buttons) plus a **Reset Data** option.
  - All inventory, requests, simulated date, and theme preferences persist in browser `localStorage` across page refreshes.

### Optional Enhancements Implemented
- **Live Summary Dashboard**: Displays items currently issued, overdue request count and accrued fines, most borrowed item, and total available bench stock.
- **CSV Export**: Downloads complete request history (including computed status and fines) as a `.csv` file from the Lab Desk.
- **Dark Mode**: Full light/dark theme toggle (`Paper` / `Night`) persisted in `localStorage`.

## Tech Stack
- **Frontend**: React 19, TypeScript, Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`), Space Grotesk, General Sans, JetBrains Mono
- **Icons**: Lucide React
- **Persistence**: Browser `localStorage` (client-side, zero-login)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Type-check
npm run lint

# Build for production
npm run build
```

## Testing Overdue Cases (Evaluator Guide)
1. Use the **Today's Date Setting** bar at the top of the app to advance the date (`+1 Day`, `+3 Days`, `+7 Days`, or select any custom date).
2. Check **01. Equipment** dashboard metrics, **03. My Requests**, or **04. Lab Desk** to observe `Approved` loans transitioning to `Overdue` with `Rs. 10/day` fines.
3. Click **Mark Returned** in **04. Lab Desk** to restore item stock and permanently lock the final fine on the returned record.
4. Refresh the page to confirm all state persists; use **Reset Data** in the top bar anytime to restore the initial demo dataset.

## Known Notes
- Data is stored locally in the browser via `localStorage` (per browser/device), so clearing browser storage resets the state to the default seed inventory.
