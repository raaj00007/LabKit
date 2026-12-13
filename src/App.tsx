import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BorrowRequestForm } from './components/BorrowRequestForm';
import { DashboardStrip } from './components/DashboardStrip';
import { DateSimulatorBar } from './components/DateSimulatorBar';
import { EquipmentCatalog } from './components/EquipmentCatalog';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LabDeskView } from './components/LabDeskView';
import { MosaicBackground } from './components/MosaicBackground';
import { MyRequestsView } from './components/MyRequestsView';
import { PolicyBentoSection } from './components/PolicyBentoSection';
import {
  createInitialEquipment,
  createInitialRequests,
} from './data/seedData';
import {
  BorrowRequest,
  EquipmentItem,
  ToastNotice,
  ViewTab,
} from './types/labkit';
import { getRealTodayISO, isValidISODate } from './utils/dateUtils';
import {
  generateNextRequestId,
  getCurrentFine,
  getDisplayStatus,
  validateBorrowRequest,
} from './utils/validation';

const STORAGE_KEYS = {
  equipment: 'labkit_equipment_v1',
  requests: 'labkit_requests_v1',
  todayDate: 'labkit_today_date_v1',
  darkMode: 'labkit_dark_mode_v1',
  lastRoll: 'labkit_last_roll_v1',
};

function readStoredJSON<T>(key: string, fallback: () => T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback();
    return JSON.parse(raw) as T;
  } catch {
    return fallback();
  }
}

export default function App() {
  const [equipment, setEquipment] = useState<EquipmentItem[]>(() =>
    readStoredJSON(STORAGE_KEYS.equipment, createInitialEquipment)
  );
  const [requests, setRequests] = useState<BorrowRequest[]>(() =>
    readStoredJSON(STORAGE_KEYS.requests, createInitialRequests)
  );
  const [todayDate, setTodayDate] = useState<string>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.todayDate);
      return stored && isValidISODate(stored) ? stored : getRealTodayISO();
    } catch {
      return getRealTodayISO();
    }
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.darkMode) === 'true';
    } catch {
      return false;
    }
  });
  const [lastStudentRoll, setLastStudentRoll] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.lastRoll) ?? '';
    } catch {
      return '';
    }
  });

  const [activeTab, setActiveTab] = useState<ViewTab>('equipment');
  const [preselectedItemId, setPreselectedItemId] = useState<string>('');
  const [toast, setToast] = useState<ToastNotice | null>(null);

  // Persist core data in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.equipment, JSON.stringify(equipment));
    } catch {
      // Ignore storage quota errors
    }
  }, [equipment]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.requests, JSON.stringify(requests));
    } catch {
      // Ignore storage quota errors
    }
  }, [requests]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.todayDate, todayDate);
    } catch {
      // Ignore storage quota errors
    }
  }, [todayDate]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lastRoll, lastStudentRoll);
    } catch {
      // Ignore storage quota errors
    }
  }, [lastStudentRoll]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.darkMode, String(darkMode));
    } catch {
      // Ignore storage quota errors
    }
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Auto-clear toast after 5 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ id: `${Date.now()}`, type, message });
  };

  const handleNavigate = (tab: ViewTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBorrowFromCatalog = (itemId: string) => {
    const item = equipment.find((e) => e.id === itemId);
    if (!item || item.availableUnits <= 0) {
      showToast('error', 'This item is currently Out of Stock.');
      return;
    }
    setPreselectedItemId(itemId);
    handleNavigate('request');
  };

  const handleCreateBorrowRequest = (data: {
    studentName: string;
    rollNumber: string;
    itemId: string;
    quantity: number;
    borrowDate: string;
    returnDate: string;
  }) => {
    const validation = validateBorrowRequest(data, equipment, requests, todayDate);
    if (!validation.valid) {
      showToast('error', validation.error ?? 'Validation failed.');
      return { ok: false, error: validation.error };
    }

    const item = equipment.find((e) => e.id === data.itemId)!;
    const requestId = generateNextRequestId(requests);

    const newRequest: BorrowRequest = {
      requestId,
      studentName: data.studentName,
      rollNumber: data.rollNumber,
      itemId: item.id,
      itemName: item.name,
      quantity: data.quantity,
      borrowDate: data.borrowDate,
      returnDate: data.returnDate,
      status: 'Pending',
      finalFine: 0,
      createdAt: todayDate,
    };

    setRequests((prev) => [newRequest, ...prev]);
    setLastStudentRoll(data.rollNumber);
    showToast(
      'success',
      `Request ${requestId} submitted for ${item.name} (Pending Lab Desk approval).`
    );
    return { ok: true, requestId };
  };

  const handleCancelRequest = (requestId: string) => {
    const target = requests.find((r) => r.requestId === requestId);
    if (!target) return;
    if (target.status !== 'Pending') {
      showToast('error', 'Only Pending requests can be cancelled.');
      return;
    }

    setRequests((prev) =>
      prev.map((r) =>
        r.requestId === requestId ? { ...r, status: 'Cancelled' } : r
      )
    );
    showToast('success', `Request ${requestId} has been cancelled.`);
  };

  const handleApproveRequest = (requestId: string) => {
    const target = requests.find((r) => r.requestId === requestId);
    if (!target || target.status !== 'Pending') {
      showToast('error', 'Only Pending requests can be approved.');
      return;
    }

    const item = equipment.find((e) => e.id === target.itemId);
    if (!item || item.availableUnits < target.quantity) {
      const avail = item?.availableUnits ?? 0;
      showToast(
        'error',
        `Approval blocked for ${requestId}: requires ${target.quantity} unit(s) of ${target.itemName}, but only ${avail} available.`
      );
      return;
    }

    setEquipment((prev) =>
      prev.map((eq) =>
        eq.id === target.itemId
          ? { ...eq, availableUnits: Math.max(0, eq.availableUnits - target.quantity) }
          : eq
      )
    );

    setRequests((prev) =>
      prev.map((r) =>
        r.requestId === requestId ? { ...r, status: 'Approved' } : r
      )
    );
    showToast(
      'success',
      `Approved ${requestId}. Deducted ${target.quantity} unit(s) from ${target.itemName}.`
    );
  };

  const handleRejectRequest = (requestId: string) => {
    const target = requests.find((r) => r.requestId === requestId);
    if (!target || target.status !== 'Pending') {
      showToast('error', 'Only Pending requests can be rejected.');
      return;
    }

    setRequests((prev) =>
      prev.map((r) =>
        r.requestId === requestId ? { ...r, status: 'Rejected' } : r
      )
    );
    showToast('success', `Request ${requestId} marked as Rejected.`);
  };

  const handleMarkReturned = (requestId: string) => {
    const target = requests.find((r) => r.requestId === requestId);
    if (!target || target.status !== 'Approved') {
      showToast('error', 'Only Approved requests can be marked Returned.');
      return;
    }

    const lockedFine = getCurrentFine(target, todayDate);

    setEquipment((prev) =>
      prev.map((eq) =>
        eq.id === target.itemId
          ? {
              ...eq,
              availableUnits: Math.min(
                eq.totalUnits,
                eq.availableUnits + target.quantity
              ),
            }
          : eq
      )
    );

    setRequests((prev) =>
      prev.map((r) =>
        r.requestId === requestId
          ? {
              ...r,
              status: 'Returned',
              finalFine: lockedFine,
              returnedDate: todayDate,
            }
          : r
      )
    );

    showToast(
      'success',
      lockedFine > 0
        ? `Returned ${requestId}. Restored ${target.quantity} unit(s) and locked fine at Rs. ${lockedFine}.`
        : `Returned ${requestId}. Restored ${target.quantity} unit(s) with Rs. 0 fine.`
    );
  };

  const handleResetDemoData = () => {
    const freshEquipment = createInitialEquipment();
    const freshRequests = createInitialRequests();
    const realToday = getRealTodayISO();
    setEquipment(freshEquipment);
    setRequests(freshRequests);
    setTodayDate(realToday);
    setLastStudentRoll('');
    showToast('success', 'Restored default lab inventory, requests, and current date.');
  };

  const pendingCount = requests.filter((r) => r.status === 'Pending').length;
  const availableUnitsTotal = equipment.reduce(
    (sum, item) => sum + item.availableUnits,
    0
  );
  const overdueCount = requests.filter(
    (r) => getDisplayStatus(r, todayDate) === 'Overdue'
  ).length;

  return (
    <div className="relative min-h-screen flex flex-col text-[#1A3C2B] dark:text-[#E8EAE6]">
      <MosaicBackground />

      <Header
        activeTab={activeTab}
        onSelectTab={handleNavigate}
        pendingCount={pendingCount}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      {/* Offset for fixed top header (h-14 on desktop, h-14 + ~38px mobile tab row on mobile) */}
      <main className="relative z-10 flex-1 pt-[96px] md:pt-14">
        <DateSimulatorBar
          todayDate={todayDate}
          onChangeTodayDate={setTodayDate}
          onResetDemoData={handleResetDemoData}
        />

        {activeTab === 'equipment' && (
          <>
            <HeroSection
              totalItemsCount={equipment.length}
              availableUnitsTotal={availableUnitsTotal}
              overdueCount={overdueCount}
              onNavigate={handleNavigate}
            />
            <DashboardStrip
              equipment={equipment}
              requests={requests}
              todayDate={todayDate}
            />
            <EquipmentCatalog
              equipment={equipment}
              onBorrowItem={handleBorrowFromCatalog}
            />
            <PolicyBentoSection />
          </>
        )}

        {activeTab === 'request' && (
          <BorrowRequestForm
            equipment={equipment}
            requests={requests}
            todayDate={todayDate}
            preselectedItemId={preselectedItemId}
            lastStudentRoll={lastStudentRoll}
            onSubmitRequest={handleCreateBorrowRequest}
            onGoToMyRequests={(roll) => {
              setLastStudentRoll(roll);
              handleNavigate('my-requests');
            }}
          />
        )}

        {activeTab === 'my-requests' && (
          <MyRequestsView
            requests={requests}
            todayDate={todayDate}
            initialRollFilter={lastStudentRoll}
            onCancelRequest={handleCancelRequest}
            onGoToRequestForm={() => handleNavigate('request')}
          />
        )}

        {activeTab === 'lab-desk' && (
          <LabDeskView
            equipment={equipment}
            requests={requests}
            todayDate={todayDate}
            onApproveRequest={handleApproveRequest}
            onRejectRequest={handleRejectRequest}
            onMarkReturned={handleMarkReturned}
          />
        )}
      </main>

      {/* Clean Technical Minimalist Footer */}
      <footer className="relative z-10 border-t border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 bg-[#F7F7F5]/95 dark:bg-[#0E1310]/95">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#3A3A38]/80 dark:text-[#E8EAE6]/70">
            LabKit · Hardware Lab Inventory & Borrowing Ledger
          </div>
          <div className="flex flex-wrap items-center gap-5 font-mono-tech text-[11px] uppercase tracking-[0.08em]">
            <button
              type="button"
              onClick={() => handleNavigate('equipment')}
              className="hover:underline cursor-pointer"
            >
              Equipment
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('request')}
              className="hover:underline cursor-pointer"
            >
              Request
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('my-requests')}
              className="hover:underline cursor-pointer"
            >
              My Requests
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('lab-desk')}
              className="hover:underline cursor-pointer"
            >
              Lab Desk
            </button>
          </div>
        </div>
      </footer>

      {/* Toast Notification (Zero shadow, 1px hairline border) */}
      {toast && (
        <div
          role={toast.type === 'error' ? 'alert' : 'status'}
          className={`fixed bottom-4 right-4 z-50 max-w-md border px-4 py-3 flex items-start gap-3 rounded-[2px] ${
            toast.type === 'error'
              ? 'bg-[#FFF5F2] dark:bg-[#24120E] border-[#FF8C69] text-[#7A2710] dark:text-[#FF8C69]'
              : 'bg-[#F7F7F5] dark:bg-[#131A16] border-[#1A3C2B] dark:border-[#9EFFBF] text-[#1A3C2B] dark:text-[#9EFFBF]'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
          )}
          <span className="text-sm leading-snug flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
