import React, { useEffect, useMemo, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "./ThemeProvider";
const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:8000";

// =================================================================================
// MACHINE COMPANY & CAPACITY MAPPING
// =================================================================================
const MACHINE_SPECS = {
  1: { company: "ISGEC", capacity: 160 },
  2: { company: "ISGEC", capacity: 160 },
  3: { company: "ISGEC", capacity: 450 },
  4: { company: "ISGEC", capacity: 300 },
  5: { company: "ISGEC", capacity: 160 },
  6: { company: "ISGEC", capacity: 300 },
  7: { company: "ISGEC", capacity: 300 },
  8: { company: "ISGEC", capacity: 300 },
  9: { company: "ISGEC", capacity: 300 },
  10: { company: "ISGEC", capacity: 160 },
  11: { company: "ISGEC", capacity: 250 },
  12: { company: "ISGEC", capacity: 250 },
  13: { company: "ISGEC", capacity: 250 },
  14: { company: "ISGEC", capacity: 250 },
  15: { company: "ISGEC", capacity: 250 },
  16: { company: "ISGEC", capacity: 250 },
  17: { company: "ISGEC", capacity: 250 },
  18: { company: "ISGEC", capacity: 250 },
  19: { company: "ISGEC", capacity: 250 },
  20: { company: "ISGEC", capacity: 250 },
  21: { company: "AIDA", capacity: 200 },
  22: { company: "AIDA", capacity: 200 },
  23: { company: "AIDA", capacity: 200 },
  24: { company: "AIDA", capacity: 200 },
  25: { company: "AIDA", capacity: 200 },
  26: { company: "AIDA", capacity: 200 },
  27: { company: "AIDA", capacity: 200 },
  28: { company: "AIDA", capacity: 200 },
  29: { company: "AIDA", capacity: 200 },
  30: { company: "AIDA", capacity: 200 },
  31: { company: "AIDA", capacity: 200 },
  32: { company: "AIDA", capacity: 200 },
  33: { company: "AIDA", capacity: 200 },
  34: { company: "AIDA", capacity: 200 },
  35: { company: "AIDA", capacity: 200 },
  36: { company: "AIDA", capacity: 200 },
  37: { company: "AIDA", capacity: 200 },
  38: { company: "AIDA", capacity: 200 },
  39: { company: "AIDA", capacity: 200 },
  40: { company: "AIDA", capacity: 200 },
  41: { company: "ISGEC", capacity: 110 },
  42: { company: "ISGEC", capacity: 110 },
  43: { company: "ISGEC", capacity: 110 },
  44: { company: "ISGEC", capacity: 63 },
  45: { company: "ISGEC", capacity: 63 },
  46: { company: "ISGEC", capacity: 63 },
};

const getMachineSpec = (machineNo) => {
  const num = parseInt(String(machineNo).replace(/\D/g, ""), 10);
  return MACHINE_SPECS[num] || { company: "N/A", capacity: "N/A" };
};

// =================================================================================
// IDLE REASONS & ICONS DATA
// =================================================================================
const IDLE_REASONS = {
  "Tool Breakdown": [
    "Overload / Wrong Parameters",
    "Material Hardness",
    "Coolant Issue",
    "Improper Clamping",
    "Wear and Tear",
    "Other",
  ],
  "Machine Breakdown": [
    "Electrical/Electronic Failure",
    "Motor / Drive Trip",
    "Mechanical Failure",
    "Hydraulic / Pneumatic Issue",
    "Software / CNC Error",
    "Other",
  ],
  "Machine Maintenance": [
    "Lubrication / Oiling",
    "Filter / Tank Cleaning",
    "Preventive Maintenance (PM)",
    "Adjustments & Tightening",
    "Other",
  ],
  "Tool Maintenance": [
    "Tool Sharpening / Grinding",
    "Insert Rotation",
    "Chip / Burr Clearing",
    "Offset Adjustment",
    "Other",
  ],
  "Tool Change": [
    "Tool Life Reached",
    "Operation Change",
    "Tool Breakage Replacement",
    "Other",
  ],
  "Material Shortage": [
    "Delay from Store",
    "Delay from Previous Process",
    "Trolley / Forklift Unavailable",
    "Material Hold by QC",
    "Other",
  ],
  "Operator Unavailable": [
    "Tea / Lunch Break",
    "Shift Handover",
    "Nature's Call",
    "Gone to Store / Supervisor",
    "Meeting / Training",
    "Other",
  ],
  Other: ["Other"],
};

const CATEGORY_ICONS = {
  "Tool Breakdown": "bi bi-hammer",
  "Machine Breakdown": "bi bi-lightning-charge-fill",
  "Machine Maintenance": "bi bi-gear-fill",
  "Tool Maintenance": "bi bi-tools",
  "Tool Change": "bi bi-arrow-repeat",
  "Material Shortage": "bi bi-boxes",
  "Operator Unavailable": "bi bi-person-x-fill",
  Other: "bi bi-question-circle-fill",
};

// =================================================================================
// PREMIUM CUSTOM DROPDOWN COMPONENT
// =================================================================================
const CustomDropdown = ({ value, onChange, options, placeholder, icon }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: "relative", width: "100%" }}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%",
          padding: "14px 18px",
          borderRadius: "12px",
          background: "var(--app-input)",
          color: value
            ? "var(--app-text)"
            : "var(--app-text-muted)",
          border: `1px solid ${isOpen
            ? "var(--app-primary)"
            : "var(--app-border)"
            }`,
          boxShadow: isOpen
            ? "0 0 0 3px rgba(245, 158, 11, 0.15)"
            : "0 4px 15px rgba(0,0,0,0.2)",
          fontSize: "15px",
          fontWeight: "600",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transition: "all 0.3s ease",
          userSelect: "none",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {value && icon && CATEGORY_ICONS[value] && (
            <i
              className={CATEGORY_ICONS[value]}
              style={{ color: "var(--app-warning)" }}
            ></i>
          )}
          <span>{value || placeholder}</span>
        </div>
        <div
          style={{
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            color: isOpen ? "var(--app-warning)" : "var(--app-text-muted)",
            display: "flex",
            alignItems: "center",
          }}
        >
          ▼
        </div>
      </div>

      {isOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            marginTop: "8px",
            background: "var(--app-card)",
            border: "1px solid var(--app-border)",
            borderRadius: "12px",
            boxShadow: "var(--app-modal-shadow)",
            maxHeight: "250px",
            overflowY: "auto",
            zIndex: 9999,
            animation:
              "slideDownDropdown 0.2s cubic-bezier(0.4, 0, 0.2, 1) forwards",
            transformOrigin: "top center",
          }}
        >
          {options.map((opt, idx) => (
            <div
              key={idx}
              onClick={() => {
                onChange(opt);
                setIsOpen(false);
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  "var(--app-info-soft)";

                e.currentTarget.style.color =
                  "var(--app-primary)";

                e.currentTarget.style.paddingLeft = "24px";
              }}

              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  value === opt
                    ? "var(--app-info-soft)"
                    : "transparent";

                e.currentTarget.style.color =
                  value === opt
                    ? "var(--app-primary)"
                    : "var(--app-text)";

                e.currentTarget.style.paddingLeft = "18px";
              }}
              style={{
                padding: "14px 18px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "500",
                color:
                  value === opt
                    ? "var(--app-primary)"
                    : "var(--app-text)",

                background:
                  value === opt
                    ? "var(--app-info-soft)"
                    : "transparent",
                borderBottom:
                  idx !== options.length - 1
                    ? "1px solid var(--app-border)"
                    : "none",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              {icon && CATEGORY_ICONS[opt] && (
                <i className={CATEGORY_ICONS[opt]} style={{ opacity: 0.7 }}></i>
              )}
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// =================================================================================
// MAIN COMPONENT
// =================================================================================
export default function Plant2Live() {
  const navigate = useNavigate();
  const location = useLocation();
  const fetchInProgressRef = useRef(false);
  const fetchFailuresRef = useRef(0);
  const nextFetchAtRef = useRef(0);
  const { isDark } = useTheme();
  const [machines, setMachines] = useState(() => {
    try {
      const cached = JSON.parse(
        sessionStorage.getItem("plant2-live-cache") || "null",
      );
      return cached && Date.now() - cached.savedAt < 10 * 60 * 1000 &&
        Array.isArray(cached.machines)
        ? cached.machines
        : [];
    } catch {
      return [];
    }
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(() => machines.length === 0);

  const [selectedMachine, setSelectedMachine] = useState(null);
  const [machineChanges, setMachineChanges] = useState([]);
  const [showChanges, setShowChanges] = useState(false);

  const [showHistoryView, setShowHistoryView] = useState(false);
  const [historyData, setHistoryData] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");
  const [historyDate, setHistoryDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [historyShift, setHistoryShift] = useState("A");
  const [historySummary, setHistorySummary] = useState(null);
  const [historyHourlySummary, setHistoryHourlySummary] = useState([]);
  const [historyMachineMeta, setHistoryMachineMeta] = useState(null);

  const [currentHour, setCurrentHour] = useState(new Date().getHours());
  const [isMounted, setIsMounted] = useState(false);
  const [currentShift, setCurrentShift] = useState("A");
  const [liveIdleSeconds, setLiveIdleSeconds] = useState({});
  const [currentTime, setCurrentTime] = useState(new Date());

  const [idleCategory, setIdleCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [idleSubReason, setIdleSubReason] = useState("");
  const [idleRemarks, setIdleRemarks] = useState("");
  const [isSubmittingReason, setIsSubmittingReason] = useState(false);

  const [reasonLoggedStates, setReasonLoggedStates] = useState(() => {
    try {
      const saved = localStorage.getItem("reasonLoggedStates_plant2");
      if (saved) return JSON.parse(saved);
    } catch (e) { }
    return {};
  });

  useEffect(() => {
    localStorage.setItem(
      "reasonLoggedStates_plant2",
      JSON.stringify(reasonLoggedStates),
    );
  }, [reasonLoggedStates]);

  const intervalRef = useRef(null);
  const lastSavedHour = useRef(new Date().getHours());

  const formatLiveIdle = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
  };

  const formatIdealDuration = (seconds, hideSeconds = false) => {
    const totalSeconds = Math.max(0, Math.floor(Number(seconds) || 0));
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    if (hideSeconds) {
      if (hrs > 0) return `${hrs} hr ${mins} min`;
      return `${mins} min`;
    }

    if (hrs > 0) return `${hrs} hr ${mins} min ${secs} sec`;
    if (mins > 0) return `${mins} min ${secs} sec`;
    return `${secs} sec`;
  };

  const formatShutHeightDisplay = (value) => {
    if (
      value === null ||
      value === undefined ||
      value === "" ||
      value === "No data" ||
      value === "N/A"
    ) {
      return "--";
    }

    const raw = String(value).trim();
    if (raw.toLowerCase().includes("fail")) return "Failed";

    const num = Number(raw);
    if (Number.isFinite(num)) {
      if (num > 0 && num <= 10) return "Failed";
      if (num <= 0) return "--";
      return num.toFixed(2);
    }

    return raw;
  };

  const getNumberValue = (...values) => {
    for (const value of values) {
      const num = Number(value);
      if (Number.isFinite(num)) return num;
    }
    return 0;
  };

  const getVisibleIdealMode = (machine) => {
    return machine?.machine_on ? "ONLINE" : "OFFLINE";
  };

  const getVisibleIdealLabel = (machine) => {
    return machine?.machine_on ? "Online Ideal" : "Offline Ideal";
  };

  const getStoredIdealSeconds = (machine) => {
    if (!machine) return 0;
    if (machine.machine_on) {
      return Number(machine.stored_online_ideal_shift || 0);
    }
    return Number(machine.stored_offline_ideal_shift || 0);
  };

  const getCurrentIdealSeconds = (machine, currentLiveSeconds = 0) => {
    if (!machine) return 0;
    if (machine.is_producing) {
      return 0;
    }
    const apiMode = String(machine.live_ideal_mode || "")
      .trim()
      .toUpperCase();
    if (machine.machine_on && apiMode === "ONLINE") {
      return Math.max(0, Number(machine.live_ideal_time || 0));
    }
    if (!machine.machine_on) {
      const apiLiveOffline =
        apiMode === "OFFLINE"
          ? Math.max(0, Number(machine.live_ideal_hour_time || 0))
          : 0;
      const frontendLiveOffline = Math.max(0, Number(currentLiveSeconds || 0));
      return Math.max(apiLiveOffline, frontendLiveOffline);
    }
    return 0;
  };

  const getVisibleIdealSeconds = (machine, currentLiveSeconds = 0) => {
    if (!machine) return 0;

    // ========================================================
    // FINAL SHIFT IDEAL TOTAL
    //
    // Backend is source of truth.
    //
    // Machine ON:
    //     total ONLINE Ideal of current shift.
    //
    // Machine OFF:
    //     total OFFLINE Ideal of current shift.
    // ========================================================

    const backendShiftTotal = machine.machine_on
      ? Number(machine.online_ideal_shift)
      : Number(machine.offline_ideal_shift);

    if (Number.isFinite(backendShiftTotal)) {
      return Math.max(0, backendShiftTotal);
    }

    // ========================================================
    // OFFLINE - FINAL DIRECT CALCULATION
    //
    // IMPORTANT:
    // Use EXACT SAME timer which is displayed in
    // the big OFFLINE TIMER box.
    //
    // Lower Offline Ideal =
    // Stored Offline Ideal + Current Offline Timer
    // ========================================================

    if (!machine.machine_on) {
      const storedOfflineSeconds = Math.max(
        0,
        Number(machine.stored_offline_ideal_shift || 0),
      );
      const currentOfflineSeconds = Math.max(
        0,
        Number(currentLiveSeconds || 0),
      );
      return storedOfflineSeconds + currentOfflineSeconds;
    }
    const stored = getStoredIdealSeconds(machine);
    const current = getCurrentIdealSeconds(machine, currentLiveSeconds);
    return Math.max(0, stored + current);
  };

  const getVisibleIdealDisplay = (machine, currentLiveSeconds = 0) => {
    const totalSeconds = getVisibleIdealSeconds(machine, currentLiveSeconds);
    if (totalSeconds <= 0) {
      return "0 sec";
    }
    return formatIdealDuration(totalSeconds, true);
  };

  const sameMachine = (a, b) => String(a) === String(b);

  const getSafeCount = (value) => {
    const count = Number(value);
    return Number.isFinite(count) ? count : 0;
  };

  const getMachineStatus = (m) => {
    if (!m.machine_on) return "OFFLINE";
    if (m.is_producing) return "RUNNING";
    return "IDLE";
  };

  const getMachineColor = (machine) => {
    if (!machine.machine_on) return "#475569";
    if (machine.is_producing) return isDark ? "#10b981" : "#15803d";
    return isDark ? "#f59e0b" : "#a16207";
  };

  const getMachineGlow = (machine) => {
    if (!machine.machine_on) return "none";
    if (machine.is_producing) return "0 0 15px rgba(16, 185, 129, 0.4)";
    return "0 0 15px rgba(245, 158, 11, 0.4)";
  };

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateShift = () => {
      const now = new Date();
      const mins = now.getHours() * 60 + now.getMinutes();
      setCurrentShift(mins >= 510 && mins < 1200 ? "A" : "B");
      setCurrentHour(now.getHours());
    };

    updateShift();
    const shiftInterval = setInterval(updateShift, 60000);
    return () => clearInterval(shiftInterval);
  }, []);

  const fetchData = async () => {
    if (!isMounted) return;
    if (Date.now() < nextFetchAtRef.current) return;
    if (fetchInProgressRef.current) {
      console.log(
        "⏭️ plant2-live fetch skipped - previous request still running",
      );
      return;
    }

    fetchInProgressRef.current = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(`${API_BASE}/api/plant2-live/`, {
        method: "GET",
        signal: controller.signal,
      });
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      if (!data.success || !Array.isArray(data.machines)) {
        throw new Error(data.error || "The live API returned invalid data.");
      }
      fetchFailuresRef.current = 0;
      nextFetchAtRef.current = 0;
      try {
        sessionStorage.setItem(
          "plant2-live-cache",
          JSON.stringify({ savedAt: Date.now(), machines: data.machines }),
        );
      } catch {
        // The live dashboard still works if browser storage is unavailable.
      }

      if (data.success && Array.isArray(data.machines)) {
        if (isMounted) {
          const machinesByNumber = new Map(
            data.machines.map((machine) => [
              String(machine.machine_no),
              machine,
            ]),
          );

          setMachines(data.machines);
          setError("");

          setSelectedMachine((prev) => {
            if (!prev) return null;
            const updated = machinesByNumber.get(String(prev.machine_no));
            return updated || prev;
          });

          setReasonLoggedStates((prev) => {
            const newState = { ...prev };
            data.machines.forEach((m) => {
              if (m.has_pending_reason) {
                newState[m.machine_no] = m.machine_on ? "IDLE" : "OFFLINE";
              } else if (
                m.is_producing ||
                (newState[m.machine_no] === "OFFLINE" && m.machine_on)
              ) {
                delete newState[m.machine_no];
              }
            });
            return newState;
          });
        }
      }
    } catch (error) {
      console.error("❌ Plant2 Live fetch error:", error);
      fetchFailuresRef.current += 1;
      const retryDelay = Math.min(
        15000 * 2 ** Math.min(fetchFailuresRef.current - 1, 3),
        60000,
      );
      nextFetchAtRef.current = Date.now() + retryDelay;
      if (isMounted) {
        setError(
          error.name === "AbortError"
            ? "Plant 2 live data timed out after 20 seconds. Retrying shortly."
            : `Failed: ${error.message}`,
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      fetchInProgressRef.current = false;
      if (isMounted) setLoading(false);
    }
  };

  useEffect(() => {
    if (!isMounted) return;

    fetchData();

    const refreshInterval = setInterval(() => {
      fetchData();
    }, 30000);

    return () => clearInterval(refreshInterval);
  }, [isMounted]);

  // =================================================================================
  // 🔥 NAYA WEBSOCKET LOGIC (Auto-Reconnect ke sath)
  // =================================================================================
  useEffect(() => {
    let ws;
    let reconnectTimer;
    let active = true;
    let reconnectDelay = 3000;

    const connectWebSocket = () => {
      if (!active) return;
      const ws_scheme = window.location.protocol === "https:" ? "wss" : "ws";
      const ws_base = API_BASE.replace(/^http/, ws_scheme).replace(/\/$/, "");
      ws = new WebSocket(`${ws_base}/ws/plant2/live/`);

      ws.onopen = () => {
        if (!active) {
          ws.close();
          return;
        }
        reconnectDelay = 3000;
        console.log("✅ WebSocket Connected! Dashboard is Live.");
      };

      ws.onmessage = (event) => {
        try {
          const response = JSON.parse(event.data);

          if (response.type !== "realtime_update") {
            return;
          }

          const liveData = response.data || {};

          if (liveData.event_type === "idle_reason_updated") {
            const machineNo = liveData.machine_no;

            console.log("📡 IDLE REASON UPDATE RECEIVED:", liveData);

            setReasonLoggedStates((prev) => ({
              ...prev,
              [machineNo]: liveData.reason_state || "IDLE",
            }));

            setMachines((prevMachines) =>
              prevMachines.map((machine) =>
                sameMachine(machine.machine_no, machineNo)
                  ? { ...machine, has_pending_reason: true }
                  : machine,
              ),
            );

            setSelectedMachine((prev) => {
              if (prev && sameMachine(prev.machine_no, machineNo)) {
                return { ...prev, has_pending_reason: true };
              }
              return prev;
            });

            return;
          }

          if (liveData.event_type === "ideal_report_updated") {
            const machineNo = liveData.machine_no;

            console.log(
              "📡 IDEAL REPORT UPDATE RECEIVED ON DASHBOARD:",
              liveData,
            );

            if (liveData.report_status === "SUBMITTED") {
              const submittedState =
                String(liveData.ideal_mode || "").toUpperCase() === "OFFLINE"
                  ? "OFFLINE"
                  : "IDLE";

              // ✅ IMPORTANT:
              // Update Reason Submitted state in EVERY open browser
              setReasonLoggedStates((prev) => ({
                ...prev,
                [machineNo]: submittedState,
              }));

              // Keep machine object also synchronized
              setMachines((prevMachines) =>
                prevMachines.map((machine) =>
                  sameMachine(machine.machine_no, machineNo)
                    ? {
                      ...machine,
                      has_pending_reason: true,
                      report_status: "SUBMITTED",
                      submitted_by: liveData.submitted_by || null,
                    }
                    : machine,
                ),
              );

              // If modal is open in another browser, update that also
              setSelectedMachine((prev) => {
                if (prev && sameMachine(prev.machine_no, machineNo)) {
                  return {
                    ...prev,
                    has_pending_reason: true,
                    report_status: "SUBMITTED",
                    submitted_by: liveData.submitted_by || null,
                  };
                }

                return prev;
              });

              // Refresh notification count in every browser
              window.dispatchEvent(new Event("notificationCountRefresh"));
            }

            fetchData();

            return;
          }

          const liveMachineNo = liveData.machine_no;

          if (liveMachineNo === undefined || liveMachineNo === null) {
            return;
          }

          const currentHourCountFromDb = getSafeCount(
            liveData.current_hour_count,
          );
          const cumulativeCountFromDb = getSafeCount(liveData.cumulative_count);

          // console.log("🔥 LIVE COUNT DATA:", liveData);

          setMachines((prevMachines) => {
            if (prevMachines.length === 0) {
              return prevMachines;
            }

            return prevMachines.map((machine) =>
              sameMachine(machine.machine_no, liveMachineNo)
                ? {
                  ...machine,
                  current_hour_count: currentHourCountFromDb,
                  cumulative_count: cumulativeCountFromDb,
                  machine_on: true,
                  is_producing: true,
                  last_activity: new Date().toLocaleTimeString("en-GB", {
                    hour12: false,
                  }),
                }
                : machine,
            );
          });

          setSelectedMachine((prev) => {
            if (prev && sameMachine(prev.machine_no, liveMachineNo)) {
              return {
                ...prev,
                current_hour_count: currentHourCountFromDb,
                cumulative_count: cumulativeCountFromDb,
                machine_on: true,
                is_producing: true,
                last_activity: new Date().toLocaleTimeString("en-GB", {
                  hour12: false,
                }),
              };
            }
            return prev;
          });
        } catch (err) {
          console.error("❌ WebSocket message parse/update error:", err);
        }
      };

      ws.onclose = () => {
        if (!active) {
          return;
        }

        console.log("⚠️ WebSocket Disconnected. Reconnecting in 3 seconds...");
        if (!active) return;
        reconnectTimer = setTimeout(connectWebSocket, reconnectDelay);
        reconnectDelay = Math.min(reconnectDelay * 2, 30000);
      };
    };

    connectWebSocket();

    return () => {
      active = false;
      clearTimeout(reconnectTimer);

      if (ws) {
        ws.onclose = null;
        if (ws.readyState === WebSocket.OPEN) {
          ws.close();
        }
      }
    };
  }, []);

  useEffect(() => {
    const idleTimer = setInterval(() => {
      const now = new Date();
      const newLiveIdle = {};

      setReasonLoggedStates((prev) => {
        let changed = false;
        const newState = { ...prev };

        machines.forEach((machine) => {
          const machineNo = machine.machine_no;
          const loggedType = newState[machineNo];

          if (loggedType === "IDLE" && machine.is_producing) {
            delete newState[machineNo];
            changed = true;
          } else if (loggedType === "OFFLINE" && machine.machine_on) {
            delete newState[machineNo];
            changed = true;
          }

          if (!machine.is_producing) {
            const currentHourStart = new Date(now);
            currentHourStart.setMinutes(0, 0, 0);
            let idleSeconds = 0;
            let baseTime = currentHourStart;

            if (!machine.machine_on && machine.offline_since) {
              const [hours, minutes, seconds] = machine.offline_since
                .split(":")
                .map(Number);
              const lastTime = new Date(now);
              lastTime.setHours(hours, minutes, seconds || 0, 0);
              baseTime = lastTime;
            } else if (
              machine.last_activity &&
              machine.last_activity !== "Never"
            ) {
              const [hours, minutes, seconds] = machine.last_activity
                .split(":")
                .map(Number);
              const lastTime = new Date(now);
              lastTime.setHours(hours, minutes, seconds || 0, 0);
              baseTime = lastTime;
            } else if (machine.on_since) {
              const [hours, minutes, seconds] = machine.on_since
                .split(":")
                .map(Number);
              const onTime = new Date(now);
              onTime.setHours(hours, minutes, seconds || 0, 0);
              baseTime = onTime;
            }

            idleSeconds =
              baseTime >= currentHourStart
                ? Math.floor((now - baseTime) / 1000)
                : Math.floor((now - currentHourStart) / 1000);
            newLiveIdle[machineNo] = Math.max(0, Math.min(idleSeconds, 3600));
          } else {
            newLiveIdle[machineNo] = 0;
          }
        });

        setLiveIdleSeconds(newLiveIdle);
        return changed ? newState : prev;
      });
    }, 1000);
    return () => clearInterval(idleTimer);
  }, [machines, currentHour]);

  useEffect(() => {
    const checkHourChange = () => {
      const now = new Date();
      const hour = now.getHours();

      if (lastSavedHour.current !== hour) {
        console.log(
          `⏰ Hour changed ${lastSavedHour.current} → ${hour}. Resetting current hour counts to 0.`,
        );

        lastSavedHour.current = hour;
        setCurrentHour(hour);
        setLiveIdleSeconds({});

        setMachines((prevMachines) =>
          prevMachines.map((machine) => ({
            ...machine,
            last_hour_count: getSafeCount(machine.current_hour_count),
            current_hour_count: 0,
          })),
        );

        setSelectedMachine((prev) =>
          prev
            ? {
              ...prev,
              last_hour_count: getSafeCount(prev.current_hour_count),
              current_hour_count: 0,
            }
            : prev,
        );

        setTimeout(() => fetchData(), 1500);
        setTimeout(() => fetchData(), 5000);
      }
    };

    const hourCheckInterval = setInterval(checkHourChange, 1000);
    return () => clearInterval(hourCheckInterval);
  }, [isMounted]);

  const checkLunchTime = () => {
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    return mins >= 12 * 60 + 15 && mins < 12 * 60 + 45;
  };

  const handleMachineClick = (machine) => {
    setSelectedMachine(machine);
    setShowChanges(false);
    setShowHistoryView(false);

    setIdleCategory("");
    setCustomCategory("");
    setIdleSubReason("");
    setIdleRemarks("");

    fetch(
      `${API_BASE}/api/machine-changes/?plant_no=2&machine_no=${machine.machine_no}`,
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setMachineChanges(data.changes);
      })
      .catch((err) => console.error("Error fetching changes:", err));
  };

  useEffect(() => {
    if (location.state?.autoOpenMachine && machines.length > 0) {
      const targetNum = parseInt(
        String(location.state.autoOpenMachine).replace(/\D/g, ""),
        10,
      );
      const targetMachine = machines.find((m) => {
        const mNum = parseInt(String(m.machine_no).replace(/\D/g, ""), 10);
        return mNum === targetNum;
      });

      if (targetMachine) {
        handleMachineClick(targetMachine);
        navigate(location.pathname, { replace: true, state: {} });
      }
    }
  }, [location.state, machines, navigate, location.pathname]);

  const fetchMachineHistory = (machineNo, dateStr, shiftVal = historyShift) => {
    setHistoryLoading(true);
    setHistoryError("");

    fetch(
      `${API_BASE}/api/machine-history/?plant_no=2&machine_no=${machineNo}&date=${dateStr}&shift=${shiftVal}`,
    )
      .then((res) => {
        if (!res.ok) throw new Error(`Server API Error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data.success) {
          setHistoryData(data.events || []);
          setHistorySummary(data.summary || null);
          setHistoryHourlySummary(data.hourly_summary || []);
          setHistoryMachineMeta(data.machine_meta || null);
        } else {
          setHistoryData([]);
          setHistorySummary(null);
          setHistoryHourlySummary([]);
          setHistoryMachineMeta(null);
          setHistoryError(data.error || "API returned success: false");
        }
      })
      .catch((err) => {
        console.error("Error fetching history:", err);
        setHistoryData([]);
        setHistorySummary(null);
        setHistoryHourlySummary([]);
        setHistoryMachineMeta(null);
        setHistoryError(err.message);
      })
      .finally(() => setHistoryLoading(false));
  };

  const toggleHistoryView = () => {
    const newShowHistory = !showHistoryView;
    setShowHistoryView(newShowHistory);
    if (newShowHistory && selectedMachine)
      fetchMachineHistory(
        selectedMachine.machine_no,
        historyDate,
        historyShift,
      );
  };

  const closeModal = () => {
    setSelectedMachine(null);
    setMachineChanges([]);
    setShowChanges(false);
    setShowHistoryView(false);
    setHistoryData([]);
    setHistorySummary(null);
    setHistoryHourlySummary([]);
    setHistoryMachineMeta(null);
    setIdleCategory("");
    setCustomCategory("");
    setIdleSubReason("");
    setIdleRemarks("");
  };

  const isFormValid =
    idleCategory &&
    idleSubReason &&
    (idleCategory !== "Other" || customCategory.trim() !== "") &&
    (idleSubReason !== "Other" || idleRemarks.trim() !== "");

  const clearNotificationsForMachine = async (machineNo) => {
    try {
      const token = localStorage.getItem("access_token");
      if (!token) return;

      const res = await fetch(`${API_BASE}/api/my-notifications/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (data.success && data.data) {
        const targetNum = parseInt(String(machineNo).replace(/\D/g, ""), 10);

        const machineNotifs = data.data.filter((n) => {
          if (n.is_read) return false;
          const dbNumMatch = String(n.machine_no).match(/\d+/);
          const dbNum = dbNumMatch ? parseInt(dbNumMatch[0], 10) : null;

          return dbNum === targetNum;
        });

        await Promise.all(
          machineNotifs.map((n) =>
            fetch(`${API_BASE}/api/read-notification/${n.id}/`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            }),
          ),
        );
      }
    } catch (err) {
      console.error("Failed to clear notifications automatically", err);
    }
  };

  const handleReasonSubmit = async () => {
    if (!idleCategory || !idleSubReason) {
      alert("Please select both Category and Reason!");
      return;
    }

    if (idleCategory === "Other" && !customCategory.trim()) {
      alert("Please specify the custom category.");
      return;
    }

    if (idleSubReason === "Other" && !idleRemarks.trim()) {
      alert("Please provide the exact issue for the 'Other' reason.");
      return;
    }

    if (!selectedMachine) {
      alert("Machine not selected.");
      return;
    }

    setIsSubmittingReason(true);

    const finalCategory =
      idleCategory === "Other" ? customCategory.trim() : idleCategory;
    let finalRemarks = idleRemarks.trim();

    if (idleCategory === "Other") {
      finalRemarks = `[Category: ${customCategory.trim()}] Issue: ${finalRemarks}`;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 15000);

    try {
      const token = localStorage.getItem("access_token");
      const currentMode = selectedMachine.machine_on ? "ONLINE" : "OFFLINE";
      const targetMachineNo = parseInt(
        String(selectedMachine.machine_no).replace(/\D/g, ""),
        10,
      );

      const notificationResponse = await fetch(
        `${API_BASE}/api/my-notifications/`,
        {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      const notificationData = await notificationResponse.json();

      if (notificationResponse.status === 401) {
        throw new Error("Session expired. Please login again.");
      }

      if (!notificationResponse.ok || !notificationData.success) {
        throw new Error(
          notificationData.error ||
          notificationData.message ||
          "Could not load current notification.",
        );
      }

      const allNotifications = Array.isArray(notificationData.data)
        ? notificationData.data
        : [];

      console.log("🔔 PLANT 2 ALL NOTIFICATIONS:", allNotifications);

      // ============================================================
      // 4. FIND ONLY CURRENT ACTIVE PLANT 2 EVENT
      //
      // Current notification:
      // created_at = null
      //
      // Notification ID == Ideal Event ID
      const currentNotifications = allNotifications.filter((notification) => {
        const machineMatch = String(notification.machine_no || "").match(/\d+/);

        const notificationMachineNo = machineMatch
          ? parseInt(machineMatch[0], 10)
          : null;

        const notificationPlant = String(
          notification.plant_location || notification.plant || "",
        )
          .trim()
          .toLowerCase();

        const notificationMode = String(
          notification.ideal_mode || "",
        ).toUpperCase();

        const notificationStatus = String(
          notification.report_status || notification.status || "",
        ).toUpperCase();

        return (
          notificationMachineNo === targetMachineNo &&
          notificationPlant === "plant 2" &&
          notificationMode === currentMode &&
          (notificationStatus === "PENDING" || notificationStatus === "")
        );
      });

      if (currentNotifications.length === 0) {
        throw new Error(
          "Current idle/offline event is not ready yet. Please wait until the machine remains idle/offline for at least 3 minutes.",
        );
      }

      const sortedCurrentNotifications = [...currentNotifications].sort(
        (a, b) => {
          const timeA = a.idle_started_at
            ? new Date(a.idle_started_at).getTime()
            : 0;
          const timeB = b.idle_started_at
            ? new Date(b.idle_started_at).getTime()
            : 0;
          if (timeB !== timeA) return timeB - timeA;
          return Number(b.id || 0) - Number(a.id || 0);
        },
      );

      const currentNotification = sortedCurrentNotifications[0];
      const eventId = currentNotification.id;

      let operatorName = "Auto Operator";
      let toolName = "Unknown Tool";

      try {
        const autoResponse = await fetch(
          `${API_BASE}/api/machines/${selectedMachine.machine_no}/auto-fill/?plant=2`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        const autoData = await autoResponse.json();
        if (autoData.success) {
          operatorName = autoData.operator_name || "Auto Operator";
          toolName = autoData.tool_id || "Unknown Tool";
        }
      } catch (autoError) {
        console.warn("⚠️ Auto-fill failed:", autoError);
      }

      const payload = {
        plant_no: 2,
        machine_no: selectedMachine.machine_no,
        operator_name: operatorName,
        tool_name: toolName,
        reason_category: finalCategory,
        specific_reason: idleSubReason,
        remark: finalRemarks,
        notification_id: eventId,
        ideal_mode: currentMode,
        submission_source: "PLANT_DASHBOARD",
      };

      const response = await fetch(
        `${API_BASE}/api/ideal-reports/${eventId}/submit/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        },
      );

      const responseText = await response.text();
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        throw new Error(`Backend returned HTTP ${response.status}`);
      }

      if (response.status === 401) {
        alert("Session expired. Please log in again to submit the reason.");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
          data.message ||
          data.detail ||
          `Reason submission failed (HTTP ${response.status})`,
        );
      }

      setReasonLoggedStates((prev) => ({
        ...prev,
        [selectedMachine.machine_no]: selectedMachine.machine_on
          ? "IDLE"
          : "OFFLINE",
      }));

      clearNotificationsForMachine(selectedMachine.machine_no);

      setIdleCategory("");
      setCustomCategory("");
      setIdleSubReason("");
      setIdleRemarks("");
      window.dispatchEvent(new Event("notificationCountRefresh"));
    } catch (err) {
      if (err.name === "AbortError") {
        alert("Backend did not respond within 15 seconds.");
      } else {
        alert(`Reason could not be saved: ${err.message}`);
      }
    } finally {
      clearTimeout(timeoutId);
      setIsSubmittingReason(false);
    }
  };

  const eventIcons = {
    ON: "🟢",
    OFF: "🔴",
    SHUT_HEIGHT_CHANGE: "🔧",
    TOOL_CHANGE: "⚙️",
    SHIFT_START: "🏁",
    SHIFT_END: "🏁",
    LUNCH_START: "🍽️",
    LUNCH_END: "✅",
    HOUR_SUMMARY: "📊",
    IDEAL_ONLINE: "🟠",
    IDEAL_OFFLINE: "⚫",
  };

  const machineSummary = useMemo(() => {
    const onMachines = machines.filter((machine) => machine.machine_on).length;
    const runningMachines = machines.filter(
      (machine) => machine.is_producing,
    ).length;
    return {
      totalMachines: machines.length,
      onMachines,
      runningMachines,
      idleMachines: onMachines - runningMachines,
      offlineMachines: machines.length - onMachines,
    };
  }, [machines]);
  const {
    totalMachines,
    onMachines,
    runningMachines,
    idleMachines,
    offlineMachines,
  } = machineSummary;
  const sortedMachines = useMemo(
    () => [...machines].sort((a, b) => a.machine_no - b.machine_no),
    [machines],
  );
  const isCurrentlyLunch = checkLunchTime();

  if ((loading || error) && machines.length === 0) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          backgroundColor: "var(--app-bg)",
          color: isDark ? "#10b981" : "var(--app-success)",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        {error ? (
          <div role="alert" style={{ maxWidth: 560, textAlign: "center" }}>
            Plant 2 data is unavailable: {error}
          </div>
        ) : (
          <>
            <div
              className="loader"
              style={{
                marginBottom: "20px",
                border: "4px solid var(--app-border)",
                borderTop: "4px solid #10b981",
                borderRadius: "50%",
                width: "50px",
                height: "50px",
                animation: "spin 1s linear infinite",
              }}
            ></div>
            Loading Plant Dashboard...
          </>
        )}
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div
      className="plant-live-page"
      style={{
        minHeight: "100vh",
        background: isDark
          ? "radial-gradient(circle at top, #1e293b 0%, #020617 100%)"
          : "var(--app-bg)",
        padding: "20px",
        color: "var(--app-text)",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        transition: "background 0.3s ease, color 0.3s ease",
      }}
    >
      {error && machines.length > 0 && (
        <div role="status" style={{ marginBottom: 12, color: "#f59e0b" }}>
          Live refresh delayed; showing the last available data. {error}
        </div>
      )}
      <style>{`
        @keyframes hardPulse { 0%, 100% { opacity: 1; background-color: #9a3412; } 50% { opacity: 0.9; background-color: #7c2d12; box-shadow: 0 0 20px rgba(249, 115, 22, 0.6); } }
        @keyframes offlinePulse { 0%, 100% { background-color: rgba(71, 85, 105, 0.1); border-color: rgba(71, 85, 105, 0.3); } 50% { background-color: rgba(71, 85, 105, 0.3); box-shadow: 0 0 15px rgba(71, 85, 105, 0.4); border-color: rgba(100, 116, 139, 0.6); } }
        @keyframes alertTextPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.02); } }
        @keyframes lunchBannerPulse { 0%, 100% { background-color: rgba(59, 130, 246, 0.15); border-color: rgba(96, 165, 250, 0.4); } 50% { background-color: rgba(59, 130, 246, 0.3); border-color: rgba(96, 165, 250, 0.8); box-shadow: 0 0 15px rgba(59, 130, 246, 0.3); } }
        @keyframes slideDownDropdown { from { opacity: 0; transform: scaleY(0.95); } to { opacity: 1; transform: scaleY(1); } }
        .plant-live-page .card-hover:hover { transform: translateY(-6px); box-shadow: var(--app-card-shadow) !important; }
        .plant-live-page ::-webkit-scrollbar { width: 8px; } .plant-live-page ::-webkit-scrollbar-track { background: var(--app-bg); } .plant-live-page ::-webkit-scrollbar-thumb { background: var(--app-border); border-radius: 4px; }
        .plant-live-page .timeline-container { position: relative; padding: 20px 0; } .plant-live-page .timeline-line { position: absolute; left: 24px; top: 0; bottom: 0; width: 2px; background: var(--app-border); }
        .plant-live-page .timeline-item { position: relative; padding-left: 60px; margin-bottom: 30px; } .plant-live-page .timeline-icon { position: absolute; left: 12px; top: 0; width: 26px; height: 26px; border-radius: 50%; background: var(--app-card); border: 2px solid var(--app-border); display: flex; align-items: center; justify-content: center; font-size: 12px; z-index: 2; }
        .plant-live-page .timeline-content { background: var(--app-input); border: 1px solid var(--app-border); padding: 15px; border-radius: 12px; }
            `}</style>

      {/* Back Button */}
      <motion.button
        type="button"
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 px-4 py-2 mb-6
                   rounded-lg border border-slate-700
                   bg-slate-800 text-slate-200
                   hover:bg-slate-700 hover:border-cyan-400
                   hover:text-cyan-400 transition-all duration-200
                   text-sm font-semibold"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </motion.button>

      {/* HEADER SECTION */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          marginBottom: "30px",
          padding: "24px",
          background: isDark
            ? "rgba(30, 41, 59, 0.7)"
            : "var(--app-card)",
          borderRadius: "20px",
          border: "1px solid var(--app-border)",
          boxShadow: isDark
            ? "0 8px 32px rgba(0, 0, 0, 0.3)"
            : "var(--app-card-shadow)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <div
              style={{
                width: "12px",
                height: "40px",
                background: "#10b981",
                borderRadius: "6px",
                boxShadow: "0 0 10px rgba(16,185,129,0.5)",
              }}
            ></div>
            <h1
              style={{
                margin: 0,
                fontSize: "32px",
                color: "var(--app-text)",
                fontWeight: "800",
              }}
            >
              Plant 2 <span style={{ color: "var(--app-success)" }}>Live Status</span>
            </h1>
          </div>
          <div
            style={{
              display: "flex",
              gap: "12px",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            <div
              style={{
                padding: "8px 16px",
                background: "var(--app-input)",
                border: "1px solid var(--app-border)",
                borderRadius: "10px",
                color: isDark ? "#34d399" : "var(--app-success)",
              }}
            >
              Shift: {currentShift}
            </div>
            <div
              style={{
                padding: "8px 16px",
                background: "var(--app-input)",
                borderRadius: "10px",
                border: "1px solid var(--app-border)",
              }}
            >
              Hour: {currentHour.toString().padStart(2, "0")}:xx
            </div>
          </div>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "16px",
          }}
        >
          {[
            {
              label: "ON MACHINES",
              value: onMachines,
              color: isDark ? "#34d399" : "#15803d",
              bg: "rgba(16, 185, 129, 0.05)",
            },
            {
              label: "RUNNING",
              value: runningMachines,
              color: isDark ? "#10b981" : "#15803d",
              bg: "rgba(16, 185, 129, 0.1)",
            },
            {
              label: "IDLE",
              value: idleMachines,
              color: isDark ? "#f59e0b" : "#a16207",
              bg: "rgba(245, 158, 11, 0.1)",
            },
            {
              label: "OFFLINE",
              value: offlineMachines,
              color: isDark ? "#64748b" : "#64748b",
              bg: "rgba(100, 116, 139, 0.1)",
            },
            {
              label: "TOTAL",
              value: totalMachines,
              color: isDark ? "#3b82f6" : "#2563eb",
              bg: "rgba(59, 130, 246, 0.1)",
            },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                textAlign: "center",
                padding: "16px 10px",
                background: stat.bg,
                borderRadius: "16px",
                border: `1px solid ${stat.color}30`,
              }}
            >
              <div
                style={{
                  fontSize: "32px",
                  fontWeight: "900",
                  color: stat.color,
                  lineHeight: "1",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "var(--app-text-muted)",
                  textTransform: "uppercase",
                  marginTop: "8px",
                  fontWeight: "700",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MACHINES GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: "24px",
        }}
      >
        {sortedMachines.map((machine) => {
          const liveIdle = liveIdleSeconds[machine.machine_no] || 0;
          const statusColor = getMachineColor(machine);
          const isOffline = !machine.machine_on;
          const isRecentlyOffline =
            isOffline &&
            machine.offline_duration_minutes !== null &&
            machine.offline_duration_minutes <= 15;
          const showIdlePulse = !isCurrentlyLunch && !machine.is_producing;
          const hasLoggedReason = reasonLoggedStates[machine.machine_no];

          const spec = getMachineSpec(machine.machine_no);

          return (
            <div
              key={machine.machine_no}
              className="card-hover"
              onClick={() => handleMachineClick(machine)}
              style={{
                position: "relative",

                background: isDark
                  ? "linear-gradient(145deg, #1e293b, #0f172a)"
                  : "var(--app-card)",

                border: "1px solid var(--app-border)",
                borderTop: `4px solid ${statusColor}`,
                borderRadius: "20px",
                padding: "20px",
                cursor: "pointer",

                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",

                boxShadow: isDark
                  ? `0 8px 20px rgba(0,0,0,0.4)${getMachineGlow(machine) === "none"
                    ? ""
                    : `, ${getMachineGlow(machine)}`
                  }`
                  : "var(--app-card-shadow)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    fontSize: "24px",
                    fontWeight: "900",
                    color: "var(--app-text)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  PP-{String(machine.machine_no).padStart(2, "0")}
                  <span
                    style={{
                      fontSize: "12px",
                      color: "var(--app-warning)",
                      fontWeight: "800",
                      padding: "4px 8px",
                      background: "var(--app-input)",
                      border: "1px solid var(--app-border)",
                      borderRadius: "6px",
                      marginLeft: "6px",
                    }}
                  >
                    {spec.company !== "N/A" ? spec.company : "N/A"}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    padding: "6px 12px",
                    background: `${statusColor}20`,
                    color: statusColor,
                    borderRadius: "20px",
                    fontWeight: "800",
                    border: `1px solid ${statusColor}40`,
                  }}
                >
                  {getMachineStatus(machine)}
                </div>
              </div>

              {isRecentlyOffline && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    color: "var(--app-text-muted)",
                    fontWeight: "700",
                    letterSpacing: "2px",
                    fontSize: "11px",
                    marginBottom: "16px",
                    textTransform: "uppercase",
                  }}
                >
                  <span
                    style={{
                      flex: 1,
                      height: "1px",
                      borderTop: "1px dashed var(--app-border)",
                    }}
                  ></span>
                  Recently Offline
                  <span
                    style={{
                      flex: 1,
                      height: "1px",
                      borderTop: "1px dashed var(--app-border)",
                    }}
                  ></span>
                </div>
              )}

              {isCurrentlyLunch && !machine.is_producing && (
                <div
                  style={{
                    background: "var(--app-input)",
                    border: "1px solid var(--app-border)",
                    color: isDark ? "#93c5fd" : "var(--app-primary)",
                    padding: "10px",
                    borderRadius: "12px",
                    textAlign: "center",
                    fontWeight: "800",
                    letterSpacing: "2px",
                    marginBottom: "16px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "10px",
                    textTransform: "uppercase",
                    animation: "lunchBannerPulse 3s infinite",
                    boxShadow: "inset 0 0 10px rgba(59, 130, 246, 0.1)",
                  }}
                >
                  <span style={{ fontSize: "20px" }}>🍽️</span>{" "}
                  <span>LUNCH TIME</span>
                </div>
              )}

              <div
                style={{
                  textAlign: "center",
                  padding: "24px 10px",

                  background: isDark
                    ? "rgba(2, 6, 23, 0.4)"
                    : "var(--app-input)",

                  borderRadius: "16px",
                  marginBottom: "16px",
                  border: "1px solid var(--app-border)",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--app-text-muted)",
                    textTransform: "uppercase",
                    fontWeight: "700",
                    marginBottom: "10px",
                  }}
                >
                  Current Hour Production
                </div>
                <div
                  style={{
                    fontSize: "56px",
                    fontWeight: "900",
                    color: statusColor,
                    lineHeight: "1",
                    textShadow: `0 0 20px ${statusColor}40`,
                  }}
                >
                  {machine.current_hour_count || 0}
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    padding: "12px",
                    background: "var(--app-input)",
                    borderRadius: "12px",
                  }}
                >
                  <div style={{ fontSize: "11px", color: "var(--app-text-muted)" }}>
                    Machine ON at
                  </div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "bold",
                      color: isDark ? "#34d399" : "var(--app-success)",
                    }}
                  >
                    {machine.on_since || "--:--"}
                  </div>
                </div>
                <div
                  style={{
                    padding: "12px",
                    background: "var(--app-input)",
                    borderRadius: "12px",
                  }}
                >
                  <div style={{ fontSize: "11px", color: "var(--app-text-muted)" }}>
                    Start Production at
                  </div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "bold",
                      color: isDark ? "#60a5fa" : "var(--app-primary)",
                    }}
                  >
                    {machine.first_count_at || "--:--"}
                  </div>
                  <div
                    style={{ fontSize: "11px", color: isDark ? "#60a5fa" : "var(--app-primary)", opacity: 0.8 }}
                  >
                    Idle: {machine.time_to_first_count || 0} min
                  </div>
                </div>
              </div>

              {showIdlePulse && liveIdle > 0 && (
                <div
                  style={{
                    padding: "16px",
                    borderRadius: "12px",
                    marginBottom: "16px",
                    textAlign: "center",
                    animation: isOffline
                      ? "offlinePulse 2s infinite"
                      : "hardPulse 2s infinite",
                    border: isOffline
                      ? "1px solid rgba(71, 85, 105, 0.4)"
                      : "1px solid rgba(249, 115, 22, 0.3)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      color: isOffline ? "var(--app-text-muted)" : "#fed7aa",
                      fontWeight: "700",
                      marginBottom: "8px",
                    }}
                  >
                    {isOffline ? "⚠️ OFFLINE TIMER" : "⚠️ LIVE IDLE"}
                  </div>
                  <div
                    style={{
                      fontSize: "32px",
                      fontWeight: "900",
                      color: isOffline ? "var(--app-text)" : "#fff",
                      lineHeight: "1",
                    }}
                  >
                    {formatLiveIdle(liveIdle)}
                  </div>
                  {isOffline && (
                    <div
                      style={{
                        fontSize: "12px",
                        color: "var(--app-text-secondary)",
                        marginTop: "8px",
                        fontWeight: "600",
                      }}
                    >
                      Offline Since:{" "}
                      <span style={{ color: "var(--app-text)" }}>
                        {machine.offline_since || "Shift Start"}
                      </span>
                    </div>
                  )}

                  {!hasLoggedReason ? (
                    <div
                      style={{
                        marginTop: "12px",
                        padding: "6px",
                        borderRadius: "6px",
                        fontSize: "11px",
                        fontWeight: "bold",
                        letterSpacing: "0.5px",
                        color: isOffline ? "var(--app-text)" : "#fecaca",
                        background: isOffline
                          ? "var(--app-input)"
                          : "var(--app-input)",
                        border: isOffline
                          ? "1px solid rgba(255,255,255,0.2)"
                          : "1px solid rgba(239, 68, 68, 0.3)",
                        animation: "alertTextPulse 1.5s infinite",
                      }}
                    >
                      ⚠️ Plz fill the information
                    </div>
                  ) : (
                    <div
                      style={{
                        marginTop: "12px",
                        padding: "6px",
                        borderRadius: "6px",
                        fontSize: "11px",
                        fontWeight: "bold",
                        letterSpacing: "0.5px",
                        color: isDark ? "#f59e0b" : "var(--app-warning)",
                        background: "var(--app-input)",
                        border: "1px solid var(--app-border)",
                      }}
                    >
                      ✅ Reason Submitted
                    </div>
                  )}
                </div>
              )}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    padding: "12px",
                    background: "var(--app-input)",
                    borderRadius: "12px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "10px",
                      color: "var(--app-text-muted)",
                      marginBottom: "4px",
                    }}
                  >
                    {getVisibleIdealLabel(machine)}
                  </div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "800",
                      color: "var(--app-warning)",
                    }}
                  >
                    {getVisibleIdealDisplay(machine, liveIdle)}
                  </div>
                </div>
                <div
                  style={{
                    padding: "12px",
                    background: "var(--app-input)",
                    borderRadius: "12px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "10px",
                      color: "var(--app-text-muted)",
                      marginBottom: "4px",
                    }}
                  >
                    Shut Height
                  </div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "800",
                      color: "var(--app-text)",
                    }}
                  >
                    {formatShutHeightDisplay(machine.shut_height)}
                  </div>
                </div>
                <div
                  style={{
                    padding: "12px",
                    background: "var(--app-input)",
                    borderRadius: "12px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "10px",
                      color: "var(--app-text-muted)",
                      marginBottom: "4px",
                    }}
                  >
                    Last Hour
                  </div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "800",
                      color: "var(--app-text-muted)",
                    }}
                  >
                    {machine.last_hour_count || 0}
                  </div>
                </div>
                <div
                  style={{
                    padding: "12px",
                   background: "var(--app-input)",
                    borderRadius: "12px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "10px",
                      color: "var(--app-text-muted)",
                      marginBottom: "4px",
                    }}
                  >
                    Cumulative
                  </div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "800",
                      color: isDark ? "#10b981" : "var(--app-success)",
                    }}
                  >
                    {machine.cumulative_count || 0}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL POPUP - FULLY RESPONSIVE */}
      {selectedMachine && (
        <div
          onClick={closeModal}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
           backgroundColor: "var(--app-modal-overlay)",
            backdropFilter: "blur(8px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            padding: "clamp(10px, 2vw, 20px)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--app-card)",
              borderRadius: "20px",
              padding: 0,
              maxWidth: "800px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
              border: "1px solid var(--app-border)",
            }}
          >
            <div
              style={{
                padding: "clamp(14px, 3vw, 30px)",
                background: `linear-gradient(135deg, ${getMachineColor(
                  selectedMachine,
                )} 0%, #0f172a 150%)`,
                borderTopLeftRadius: "20px",
                borderTopRightRadius: "20px",
              }}
            >
              {/* FIXED RESPONSIVE HEADER START */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "clamp(8px, 2vw, 15px)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "clamp(6px, 1.5vw, 10px)",
                    flexWrap: "wrap",
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      fontSize: "clamp(18px, 5vw, 32px)",
                      fontWeight: "900",
                      color: "white",
                      wordBreak: "break-word",
                    }}
                  >
                    PP-
                    {String(selectedMachine.machine_no).trim().padStart(2, "0")}
                  </div>

                  {!showHistoryView && (
                    <div
                      style={{
                        padding: "clamp(4px, 1vw, 8px) clamp(10px, 2vw, 20px)",
                        fontSize: "clamp(10px, 2.5vw, 14px)",
                        backgroundColor: "var(--app-input)",
                        color: "white",
                        borderRadius: "30px",
                        fontWeight: "800",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {getMachineStatus(selectedMachine)}
                    </div>
                  )}
                  <div
                    title={
                      showHistoryView
                        ? "Back to Dashboard"
                        : "View Timeline History"
                    }
                    style={{
                      position: "relative",
                      cursor: "pointer",
                      padding: "clamp(4px, 1vw, 10px) clamp(10px, 2vw, 15px)",
                      fontSize: "clamp(10px, 2.5vw, 14px)",
                      backgroundColor: showHistoryView
                        ? "#10b981"
                        : "var(--app-input)",
                      color: "white",
                      borderRadius: "30px",
                      fontWeight: "700",
                      border: "1px solid var(--app-border)",
                      transition: "all 0.2s",
                      display: "flex",
                      gap: "6px",
                      alignItems: "center",
                      whiteSpace: "nowrap",
                    }}
                    onClick={toggleHistoryView}
                  >
                    <span style={{ display: "flex", alignItems: "center" }}>
                      {showHistoryView ? (
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M19 12H5" />
                          <path d="M12 19l-7-7 7-7" />
                        </svg>
                      ) : (
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                          <path d="M3 3v5h5" />
                          <path d="M12 7v5l4 2" />
                        </svg>
                      )}
                    </span>
                    <span>{showHistoryView ? "Live View" : "History"}</span>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  style={{
                    background: "var(--app-input)",
                    color: "white",
                    border: "none",
                    borderRadius: "50%",
                    width: "clamp(28px, 5vw, 44px)",
                    height: "clamp(28px, 5vw, 44px)",
                    fontSize: "clamp(16px, 4vw, 24px)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  ×
                </button>
              </div>
              {/* FIXED RESPONSIVE HEADER END */}
            </div>

            {showHistoryView ? (
              <div style={{ padding: "clamp(14px, 3vw, 30px)" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "clamp(12px, 3vw, 24px)",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <h2
                      style={{
                        margin: 0,
                        color: "var(--app-text)",
                        fontSize: "clamp(15px, 4vw, 24px)",
                      }}
                    >
                      Shift Wise History
                    </h2>
                    <div
                      style={{
                        fontSize: "clamp(9px, 2vw, 12px)",
                        color: "var(--app-text-muted)",
                        marginTop: "4px",
                      }}
                    >
                      Lunch: 12:15 PM - 12:45 PM | Shift A End: 08:00 PM
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      alignItems: "center",
                      flexWrap: "wrap",
                    }}
                  >
                    <select
                      value={historyShift}
                      onChange={(e) => {
                        setHistoryShift(e.target.value);
                        fetchMachineHistory(
                          selectedMachine.machine_no,
                          historyDate,
                          e.target.value,
                        );
                      }}
                      style={{
                        padding:
                          "clamp(6px, 1.5vw, 10px) clamp(8px, 2vw, 15px)",
                        fontSize: "clamp(11px, 2.5vw, 14px)",
                        borderRadius: "8px",
                        border: "1px solid var(--app-border)",
                        background: "var(--app-input)",
                        color: "var(--app-text)",
                        fontFamily: "inherit",
                        fontWeight: "bold",
                      }}
                    >
                      <option value="A">Shift A</option>
                      <option value="B">Shift B</option>
                      <option value="ALL">Full Day</option>
                    </select>
                    <input
                      type="date"
                      value={historyDate}
                      onChange={(e) => {
                        setHistoryDate(e.target.value);
                        fetchMachineHistory(
                          selectedMachine.machine_no,
                          e.target.value,
                          historyShift,
                        );
                      }}
                      style={{
                        padding:
                          "clamp(6px, 1.5vw, 10px) clamp(8px, 2vw, 15px)",
                        fontSize: "clamp(11px, 2.5vw, 14px)",
                        borderRadius: "8px",
                        border: "1px solid var(--app-border)",
                        background: "var(--app-input)",
                        color: "var(--app-text)",
                        fontFamily: "inherit",
                        fontWeight: "bold",
                      }}
                    />
                  </div>
                </div>
                {historyError ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "clamp(20px, 5vw, 50px)",
                      background: "var(--app-input)",
                      borderRadius: "16px",
                      border: "1px dashed rgba(239, 68, 68, 0.3)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "clamp(24px, 6vw, 40px)",
                        marginBottom: "10px",
                      }}
                    >
                      ⚠️
                    </div>
                    <h3
                      style={{
                        color: isDark ? "#ef4444" : "var(--app-danger)",
                        margin: 0,
                        fontSize: "clamp(14px, 3vw, 18px)",
                      }}
                    >
                      API Connection Error
                    </h3>
                    <p
                      style={{
                        color: isDark ? "#fca5a5" : "var(--app-danger)",
                        fontSize: "clamp(11px, 2.5vw, 14px)",
                      }}
                    >
                      {historyError}
                    </p>
                  </div>
                ) : historyLoading ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "clamp(20px, 5vw, 50px)",
                      color: "var(--app-text-muted)",
                      fontSize: "clamp(12px, 3vw, 14px)",
                    }}
                  >
                    <div
                      className="loader"
                      style={{
                        margin: "0 auto 15px",
                        border: "3px solid var(--app-border)",
                        borderTop: "3px solid #10b981",
                        borderRadius: "50%",
                        width: "clamp(24px, 5vw, 40px)",
                        height: "clamp(24px, 5vw, 40px)",
                        animation: "spin 1s linear infinite",
                      }}
                    ></div>
                    Loading Shift History...
                  </div>
                ) : historyData.length === 0 &&
                  historyHourlySummary.length === 0 ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "clamp(20px, 5vw, 50px)",
                      background: "var(--app-input)",
                      borderRadius: "16px",
                      border: "1px dashed var(--app-border)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "clamp(24px, 6vw, 40px)",
                        marginBottom: "10px",
                      }}
                    >
                      📭
                    </div>
                    <h3
                      style={{
                        color: "var(--app-text-muted)",
                        margin: 0,
                        fontSize: "clamp(14px, 3vw, 18px)",
                      }}
                    >
                      No Events Found
                    </h3>
                    <p
                      style={{
                        color: "var(--app-text-muted)",
                        fontSize: "clamp(11px, 2.5vw, 14px)",
                      }}
                    >
                      There are no recorded events for this machine on{" "}
                      {historyDate}
                    </p>
                  </div>
                ) : (
                  <>
                    {historySummary && (
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(120px, 1fr))",
                          gap: "clamp(8px, 2vw, 12px)",
                          marginBottom: "clamp(15px, 3vw, 20px)",
                        }}
                      >
                        <div
                          style={{
                            padding: "clamp(8px, 2vw, 14px)",
                            background: "var(--app-input)",
                            border: "1px solid var(--app-border)",
                            borderRadius: "10px",
                            textAlign: "center",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "clamp(8px, 2vw, 10px)",
                              color: "var(--app-text-muted)",
                              textTransform: "uppercase",
                            }}
                          >
                            Production
                          </div>
                          <div
                            style={{
                              fontSize: "clamp(16px, 4vw, 24px)",
                              color: isDark ? "#10b981" : "var(--app-success)",
                              fontWeight: "900",
                            }}
                          >
                            {historySummary.production?.total_count || 0}
                          </div>
                        </div>
                        <div
                          style={{
                            padding: "clamp(8px, 2vw, 14px)",
                            background: "var(--app-input)",
                            border: "1px solid var(--app-border)",
                            borderRadius: "10px",
                            textAlign: "center",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "clamp(8px, 2vw, 10px)",
                              color: "var(--app-text-muted)",
                              textTransform: "uppercase",
                            }}
                          >
                            Online Ideal
                          </div>
                          <div
                            style={{
                              fontSize: "clamp(12px, 3vw, 16px)",
                              color: isDark ? "#f59e0b" : "var(--app-warning)",
                              fontWeight: "900",
                            }}
                          >
                            {historySummary.ideal?.online_ideal_display ||
                              "0 sec"}
                          </div>
                        </div>
                        <div
                          style={{
                            padding: "clamp(8px, 2vw, 14px)",
                            background: "var(--app-input)",
                            border: "1px solid var(--app-border)",
                            borderRadius: "10px",
                            textAlign: "center",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "clamp(8px, 2vw, 10px)",
                              color: "var(--app-text-muted)",
                              textTransform: "uppercase",
                            }}
                          >
                            Offline Ideal
                          </div>
                          <div
                            style={{
                              fontSize: "clamp(12px, 3vw, 16px)",
                              color: "var(--app-text-secondary)",
                              fontWeight: "900",
                            }}
                          >
                            {historySummary.ideal?.offline_ideal_display ||
                              "0 sec"}
                          </div>
                        </div>
                        <div
                          style={{
                            padding: "clamp(8px, 2vw, 14px)",
                            background: "var(--app-input)",
                            border: "1px solid var(--app-border)",
                            borderRadius: "10px",
                            textAlign: "center",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "clamp(8px, 2vw, 10px)",
                              color: "var(--app-text-muted)",
                              textTransform: "uppercase",
                            }}
                          >
                            Total Ideal
                          </div>
                          <div
                            style={{
                              fontSize: "clamp(12px, 3vw, 16px)",
                              color: isDark ? "#60a5fa" : "var(--app-primary)",
                              fontWeight: "900",
                            }}
                          >
                            {historySummary.ideal?.total_ideal_display ||
                              "0 sec"}
                          </div>
                        </div>
                      </div>
                    )}

                    {historyMachineMeta && (
                      <div
                        style={{
                          padding:
                            "clamp(10px, 2vw, 14px) clamp(12px, 2vw, 16px)",
                          background: "var(--app-input)",
                          border: "1px solid var(--app-border)",
                          borderRadius: "10px",
                          marginBottom: "20px",
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(120px, 1fr))",
                          gap: "8px",
                          fontSize: "clamp(11px, 2.5vw, 13px)",
                        }}
                      >
                        <div>
                          <span
                            style={{
                              color: "var(--app-text-muted)",
                              fontSize: "clamp(9px, 2vw, 11px)",
                            }}
                          >
                            Customer
                          </span>
                          <div style={{ fontWeight: "800", color: "var(--app-text)" }}>
                            {historyMachineMeta.customer_name ||
                              historyMachineMeta.customer ||
                              "N/A"}
                          </div>
                        </div>
                        <div>
                          <span
                            style={{
                              color: "var(--app-text-muted)",
                              fontSize: "clamp(9px, 2vw, 11px)",
                            }}
                          >
                            Model
                          </span>
                          <div style={{ fontWeight: "800", color: "var(--app-text)" }}>
                            {historyMachineMeta.model_name ||
                              historyMachineMeta.model ||
                              "N/A"}
                          </div>
                        </div>
                        <div>
                          <span
                            style={{
                              color: "var(--app-text-muted)",
                              fontSize: "clamp(9px, 2vw, 11px)",
                            }}
                          >
                            Part Name
                          </span>
                          <div style={{ fontWeight: "800", color: "var(--app-text)" }}>
                            {historyMachineMeta.part_name || "N/A"}
                          </div>
                        </div>
                        <div>
                          <span
                            style={{
                              color: "var(--app-text-muted)",
                              fontSize: "clamp(9px, 2vw, 11px)",
                            }}
                          >
                            Part Number
                          </span>
                          <div style={{ fontWeight: "800", color: "var(--app-text)" }}>
                            {historyMachineMeta.part_number || "N/A"}
                          </div>
                        </div>
                        <div>
                          <span
                            style={{
                              color: "var(--app-text-muted)",
                              fontSize: "clamp(9px, 2vw, 11px)",
                            }}
                          >
                            Tool Name
                          </span>
                          <div style={{ fontWeight: "800", color: "var(--app-text)" }}>
                            {historyMachineMeta.tool_name || "N/A"}
                          </div>
                        </div>
                        <div>
                          <span
                            style={{
                              color: "var(--app-text-muted)",
                              fontSize: "clamp(9px, 2vw, 11px)",
                            }}
                          >
                            Tool ID
                          </span>
                          <div
                            style={{
                              fontWeight: "800",
                              color: isDark ? "#10b981" : "var(--app-success)",
                              wordBreak: "break-all",
                            }}
                          >
                            {historyMachineMeta.tool_id ||
                              historyMachineMeta.epc ||
                              "N/A"}
                          </div>
                        </div>
                        <div>
                          <span
                            style={{
                              color: "var(--app-text-muted)",
                              fontSize: "clamp(9px, 2vw, 11px)",
                            }}
                          >
                            Latest Shut Height
                          </span>
                          <div style={{ fontWeight: "800", color: "var(--app-warning)" }}>
                            {historyMachineMeta.shut_height || "N/A"}
                          </div>
                        </div>
                      </div>
                    )}

                    <h3
                      style={{
                        margin: "0 0 12px 0",
                        color: "var(--app-text)",
                        fontSize: "clamp(14px, 3.5vw, 18px)",
                      }}
                    >
                      Hourly Shift Story
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        marginBottom: "24px",
                      }}
                    >
                      {historyHourlySummary.map((hour, index) => {
                        const combinedEvents = [];
                        (hour.ideal_segments || []).forEach((seg) =>
                          combinedEvents.push({
                            type: "IDEAL",
                            timeStr: seg.start_time,
                            data: seg,
                          }),
                        );
                        (hour.on_off_events || []).forEach((ev) =>
                          combinedEvents.push({
                            type: "ON_OFF",
                            timeStr: ev.time,
                            data: ev,
                          }),
                        );
                        (hour.tool_changes || []).forEach((ev) =>
                          combinedEvents.push({
                            type: "TOOL_CHANGE",
                            timeStr: ev.time,
                            data: ev,
                          }),
                        );
                        (hour.shut_height_changes || []).forEach((ev) =>
                          combinedEvents.push({
                            type: "SHUT_HEIGHT_CHANGE",
                            timeStr: ev.time,
                            data: ev,
                          }),
                        );

                        const parseTimeToSeconds = (tStr) => {
                          if (!tStr) return 0;
                          const match = tStr.match(
                            /(\d+):(\d+):?(\d+)?\s*(AM|PM)/i,
                          );
                          if (!match) return 0;
                          let [_, h, m, s, modifier] = match;
                          h = parseInt(h, 10);
                          if (h === 12) h = 0;
                          if (modifier && modifier.toUpperCase() === "PM")
                            h += 12;
                          return (
                            h * 3600 +
                            parseInt(m, 10) * 60 +
                            parseInt(s || 0, 10)
                          );
                        };

                        combinedEvents.sort((a, b) => {
                          const timeA = parseTimeToSeconds(a.timeStr);
                          const timeB = parseTimeToSeconds(b.timeStr);

                          if (Math.abs(timeA - timeB) <= 2) {
                            const priority = {
                              ON_OFF: 1,
                              TOOL_CHANGE: 2,
                              SHUT_HEIGHT_CHANGE: 3,
                              IDEAL: 4,
                            };
                            return (
                              (priority[a.type] || 5) - (priority[b.type] || 5)
                            );
                          }
                          return timeA - timeB;
                        });

                        return (
                          <div
                            key={index}
                            style={{
                              background: "var(--app-input)",
                              border: "1px solid var(--app-border)",
                              borderRadius: "12px",
                              padding: "clamp(10px, 2.5vw, 16px)",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                gap: "8px",
                                flexWrap: "wrap",
                                marginBottom: "8px",
                              }}
                            >
                              <div
                                style={{
                                  fontWeight: "900",
                                  color: "var(--app-text)",
                                  fontSize: "clamp(12px, 3vw, 16px)",
                                }}
                              >
                                🕒 {hour.bucket_start_display} -{" "}
                                {hour.bucket_end_display}
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  gap: "6px",
                                  flexWrap: "wrap",
                                  fontSize: "clamp(9px, 2.5vw, 12px)",
                                  fontWeight: "800",
                                }}
                              >
                                <span
                                  style={{
                                    color: isDark ? "#10b981" : "var(--app-success)",
                                    background: "var(--app-input)",
                                    padding: "4px 8px",
                                    borderRadius: "999px",
                                  }}
                                >
                                  Count: {hour.count || 0}
                                </span>
                                <span
                                  style={{
                                    color: isDark ? "#f59e0b" : "var(--app-warning)",
                                    background: "var(--app-input)",
                                    padding: "4px 8px",
                                    borderRadius: "999px",
                                  }}
                                >
                                  Online: {hour.online_ideal_display || "0 sec"}
                                </span>
                                <span
                                  style={{
                                    color: "var(--app-text-secondary)",
                                    background: "var(--app-input)",
                                    padding: "4px 8px",
                                    borderRadius: "999px",
                                  }}
                                >
                                  Offline:{" "}
                                  {hour.offline_ideal_display || "0 sec"}
                                </span>
                              </div>
                            </div>

                            <div
                              style={{
                                marginTop: "8px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "6px",
                              }}
                            >
                              {combinedEvents.map((item, i) => {
                                if (item.type === "IDEAL") {
                                  const seg = item.data;
                                  return (
                                    <div
                                      key={i}
                                      style={{
                                        padding: "8px",
                                        background:
                                          seg.mode === "OFFLINE"
                                            ? "rgba(100,116,139,0.12)"
                                            : "rgba(245,158,11,0.08)",
                                        borderLeft: `3px solid ${seg.mode === "OFFLINE"
                                          ? "#64748b"
                                          : "#f59e0b"
                                          }`,
                                        borderRadius: "6px",
                                      }}
                                    >
                                      <div
                                        style={{
                                          color: isDark ? "#e2e8f0" : "var(--app-text-secondary)",
                                          fontWeight: "800",
                                          fontSize: "clamp(11px, 2.5vw, 13px)",
                                        }}
                                      >
                                        {seg.mode} Ideal: {seg.start_time} →{" "}
                                        {seg.end_time} (
                                        {seg.bucket_overlap_display ||
                                          seg.duration_display}
                                        )
                                      </div>
                                      <div
                                        style={{
                                          color: "var(--app-text-muted)",
                                          fontSize: "clamp(9px, 2vw, 12px)",
                                          marginTop: "2px",
                                        }}
                                      >
                                        Reason: {seg.reason || "Uncategorized"}{" "}
                                        /{" "}
                                        {seg.specific_reason ||
                                          "Reason Not Provided"}{" "}
                                        {seg.remark ? ` | ${seg.remark}` : ""}
                                      </div>
                                    </div>
                                  );
                                }
                                if (item.type === "ON_OFF") {
                                  return (
                                    <div
                                      key={i}
                                      style={{
                                        color: "var(--app-text-secondary)",
                                        fontSize: "clamp(10px, 2.5vw, 13px)",
                                        padding: "3px 0",
                                      }}
                                    >
                                      {eventIcons[item.data.type] || "📌"}{" "}
                                      {item.data.time} - {item.data.title}:{" "}
                                      {item.data.details}
                                    </div>
                                  );
                                }
                                if (
                                  item.type === "TOOL_CHANGE" ||
                                  item.type === "SHUT_HEIGHT_CHANGE"
                                ) {
                                  const ev = item.data;
                                  return (
                                    <div
                                      key={i}
                                      style={{
                                        color: isDark ? "#93c5fd" : "var(--app-primary)",
                                        fontSize: "clamp(10px, 2.5vw, 13px)",
                                        padding: "3px 0",
                                      }}
                                    >
                                      {item.type === "TOOL_CHANGE"
                                        ? "⚙️"
                                        : "🔧"}{" "}
                                      {ev.time} - {ev.details}
                                      {(ev.part_name ||
                                        ev.part_number ||
                                        ev.model_name ||
                                        ev.tool_name) && (
                                          <div
                                            style={{
                                              marginTop: "2px",
                                              color: "var(--app-text-secondary)",
                                              fontSize: "clamp(9px, 2vw, 12px)",
                                            }}
                                          >
                                            {ev.customer_name ||
                                              ev.customer ||
                                              "N/A"}{" "}
                                            | {ev.model_name || ev.model || "N/A"}{" "}
                                            | {ev.part_name || "N/A"} | Part No:{" "}
                                            {ev.part_number || "N/A"} | Tool:{" "}
                                            {ev.tool_name || "N/A"}
                                          </div>
                                        )}
                                    </div>
                                  );
                                }
                                return null;
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <h3
                      style={{
                        margin: "0 0 12px 0",
                        color: "var(--app-text)",
                        fontSize: "clamp(14px, 3.5vw, 18px)",
                      }}
                    >
                      Full Timeline
                    </h3>
                    <div className="timeline-container">
                      <div className="timeline-line"></div>
                      {historyData.map((event, index) => {
                        const isOff =
                          event.type === "OFF" ||
                          event.type === "IDEAL_OFFLINE";
                        const isChange =
                          String(event.type).includes("CHANGE") ||
                          event.type === "TOOL_CHANGE" ||
                          event.type === "SHUT_HEIGHT_CHANGE";
                        const isIdeal = String(event.type).startsWith("IDEAL");
                        const color = isOff
                          ? "#64748b"
                          : isChange
                            ? "#3b82f6"
                            : isIdeal
                              ? "#f59e0b"
                              : "#10b981";
                        return (
                          <div key={index} className="timeline-item">
                            <div
                              className="timeline-icon"
                              style={{ borderColor: color }}
                            >
                              {eventIcons[event.type] || "📌"}
                            </div>
                            <div
                              className="timeline-content"
                              style={{
                                borderLeft: `3px solid ${color}`,
                                padding: "clamp(8px, 2vw, 12px)",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  marginBottom: "4px",
                                  flexWrap: "wrap",
                                  gap: "5px",
                                }}
                              >
                                <span
                                  style={{
                                    fontWeight: "bold",
                                    color: color,
                                    fontSize: "clamp(12px, 3vw, 16px)",
                                  }}
                                >
                                  {event.title || event.type.replace(/_/g, " ")}
                                </span>
                                <span
                                  style={{
                                    color: "var(--app-text-muted)",
                                    fontSize: "clamp(10px, 2.5vw, 14px)",
                                    background: "var(--app-input)",
                                    padding: "2px 8px",
                                    borderRadius: "15px",
                                  }}
                                >
                                  {event.time}
                                </span>
                              </div>
                              <div
                                style={{
                                  color: isDark ? "#e2e8f0" : "var(--app-text-secondary)",
                                  fontSize: "clamp(11px, 2.5vw, 14px)",
                                  lineHeight: "1.4",
                                }}
                              >
                                {event.details ||
                                  (isOff
                                    ? "Machine detected as Offline/No Signal"
                                    : "Machine Power/Signal Restored")}
                              </div>
                              {(event.part_name ||
                                event.part_number ||
                                event.model_name ||
                                event.tool_name) && (
                                  <div
                                    style={{
                                      marginTop: "6px",
                                      padding: "6px 8px",
                                      borderRadius: "6px",
                                      background: "var(--app-input)",
                                      color: "var(--app-text-secondary)",
                                      fontSize: "clamp(9px, 2vw, 12px)",
                                    }}
                                  >
                                    <b style={{ color: isDark ? "#93c5fd" : "var(--app-primary)" }}>TID Map:</b>{" "}
                                    {event.customer_name ||
                                      event.customer ||
                                      "N/A"}{" "}
                                    | {event.model_name || event.model || "N/A"} |{" "}
                                    {event.part_name || "N/A"} | Part No:{" "}
                                    {event.part_number || "N/A"} | Tool:{" "}
                                    {event.tool_name || "N/A"}
                                  </div>
                                )}
                              <div
                                style={{
                                  fontSize: "clamp(9px, 2vw, 11px)",
                                  color: "var(--app-text-muted)",
                                  marginTop: "8px",
                                  display: "flex",
                                  gap: "10px",
                                  flexWrap: "wrap",
                                }}
                              >
                                <span>Shift: {event.shift}</span>
                                <span>
                                  System Time:{" "}
                                  {event.system_time || event.raw_time}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div
                style={{
                  padding: "clamp(14px, 3vw, 30px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "clamp(12px, 3vw, 24px)",
                }}
              >
                {!selectedMachine.is_producing && (
                  <div
                    style={{
                      background: isDark
                        ? "linear-gradient(145deg, rgba(245, 158, 11, 0.08), rgba(2, 6, 23, 0.8))"
                        : "var(--app-warning-soft)",
                      padding: "clamp(12px, 3vw, 24px)",
                      borderRadius: "16px",
                      border: "1px solid var(--app-border)",
                      boxShadow: "inset 0 0 20px rgba(245, 158, 11, 0.05)",
                    }}
                  >
                    <h3
                      style={{
                        margin: "0 0 16px 0",
                        color: "var(--app-warning)",
                        display: "flex",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "8px",
                        fontSize: "clamp(14px, 3.5vw, 20px)",
                      }}
                    >
                      <div
                        style={{
                          background: "var(--app-input)",
                          width: "28px",
                          height: "28px",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 0 10px rgba(245, 158, 11, 0.3)",
                        }}
                      >
                        <i
                          className="bi bi-exclamation-triangle-fill"
                          style={{ fontSize: "14px" }}
                        ></i>
                      </div>
                      Log Downtime Reason
                      <span
                        style={{
                          fontSize: "clamp(9px, 2vw, 12px)",
                          padding: "3px 8px",
                          borderRadius: "4px",
                          background: selectedMachine.machine_on
                            ? "rgba(16, 185, 129, 0.2)"
                            : "rgba(239, 68, 68, 0.2)",
                          color: selectedMachine.machine_on
                            ? "#34d399"
                            : "#fca5a5",
                          border: `1px solid ${selectedMachine.machine_on
                            ? "rgba(16, 185, 129, 0.4)"
                            : "rgba(239, 68, 68, 0.4)"
                            }`,
                          marginLeft: "auto",
                        }}
                      >
                        {selectedMachine.machine_on
                          ? "ONLINE (IDLE)"
                          : "OFFLINE"}
                      </span>
                    </h3>

                    {!reasonLoggedStates[selectedMachine.machine_no] ? (
                      <>
                        <div style={{ marginBottom: "12px" }}>
                          <label
                            style={{
                              fontSize: "clamp(9px, 2vw, 11px)",
                              color: "var(--app-warning)",
                              fontWeight: "800",
                              textTransform: "uppercase",
                              marginBottom: "6px",
                              display: "block",
                              letterSpacing: "1px",
                            }}
                          >
                            1. Select Category
                          </label>
                          <CustomDropdown
                            value={idleCategory}
                            placeholder="-- Choose Category --"
                            icon={true}
                            options={Object.keys(IDLE_REASONS)}
                            onChange={(val) => {
                              setIdleCategory(val);
                              if (val !== "Other") setCustomCategory("");
                              if (val === "Other") {
                                setIdleSubReason("Other");
                              } else {
                                setIdleSubReason("");
                              }
                              setIdleRemarks("");
                            }}
                          />
                        </div>

                        {idleCategory === "Other" && (
                          <div
                            style={{
                              marginBottom: "12px",
                              animation:
                                "slideDownDropdown 0.3s ease-out forwards",
                            }}
                          >
                            <label
                              style={{
                                fontSize: "clamp(9px, 2vw, 11px)",
                                color: isDark ? "#10b981" : "var(--app-success)",
                                fontWeight: "800",
                                textTransform: "uppercase",
                                marginBottom: "6px",
                                display: "flex",
                                alignItems: "center",
                                gap: "5px",
                                letterSpacing: "1px",
                              }}
                            >
                              <i className="bi bi-pencil-square"></i> Please
                              Specify Custom Category
                            </label>
                            <input
                              type="text"
                              placeholder="Type custom category name..."
                              value={customCategory}
                              onChange={(e) =>
                                setCustomCategory(e.target.value)
                              }
                              style={{
                                width: "100%",
                                padding: "10px 14px",
                                borderRadius: "8px",
                                background: "var(--app-input)",
                                color: "var(--app-text)",
                                border: "1px solid var(--app-border)",
                                fontSize: "clamp(11px, 2.5vw, 14px)",
                                outline: "none",
                              }}
                            />
                          </div>
                        )}

                        {idleCategory && (
                          <div
                            style={{
                              marginBottom: "12px",
                              animation:
                                "slideDownDropdown 0.3s ease-out forwards",
                            }}
                          >
                            <label
                              style={{
                                fontSize: "clamp(9px, 2vw, 11px)",
                                color: "var(--app-warning)",
                                fontWeight: "800",
                                textTransform: "uppercase",
                                marginBottom: "6px",
                                display: "block",
                                letterSpacing: "1px",
                              }}
                            >
                              2. Specific Reason
                            </label>
                            <CustomDropdown
                              value={idleSubReason}
                              placeholder="-- Choose Reason --"
                              icon={false}
                              options={IDLE_REASONS[idleCategory]}
                              onChange={(val) => {
                                setIdleSubReason(val);
                                if (val !== "Other") setIdleRemarks("");
                              }}
                            />
                          </div>
                        )}

                        {idleSubReason === "Other" && (
                          <div
                            style={{
                              marginBottom: "16px",
                              animation:
                                "slideDownDropdown 0.3s ease-out forwards",
                            }}
                          >
                            <label
                              style={{
                                fontSize: "clamp(9px, 2vw, 11px)",
                                color: isDark ? "#10b981" : "var(--app-success)",
                                fontWeight: "800",
                                textTransform: "uppercase",
                                marginBottom: "6px",
                                display: "flex",
                                alignItems: "center",
                                gap: "5px",
                                letterSpacing: "1px",
                              }}
                            >
                              <i className="bi bi-pencil-square"></i>{" "}
                              {idleCategory === "Other"
                                ? "3. Please Specify Exact Issue"
                                : "3. Please Specify Reason"}
                            </label>
                            <textarea
                              rows="2"
                              placeholder="Type the exact issue here..."
                              value={idleRemarks}
                              onChange={(e) => setIdleRemarks(e.target.value)}
                              style={{
                                width: "100%",
                                padding: "10px 14px",
                                borderRadius: "8px",
                                background: "var(--app-input)",
                                color: "var(--app-text)",
                                border: "1px solid var(--app-border)",
                                fontSize: "clamp(11px, 2.5vw, 14px)",
                                outline: "none",
                                resize: "vertical",
                              }}
                            />
                          </div>
                        )}

                        <button
                          onClick={handleReasonSubmit}
                          disabled={isSubmittingReason || !isFormValid}
                          style={{
                            width: "100%",
                            padding: "clamp(10px, 2.5vw, 16px)",
                            borderRadius: "10px",
                            marginTop: "6px",
                            background: !isFormValid
                              ? "rgba(255,255,255,0.05)"
                              : "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                            color: !isFormValid ? "var(--app-text-muted)" : "#0f172a",
                            border: !isFormValid
                              ? "1px dashed rgba(255,255,255,0.1)"
                              : "none",
                            fontWeight: "800",
                            fontSize: "clamp(12px, 3vw, 16px)",
                            letterSpacing: "1px",
                            textTransform: "uppercase",
                            cursor: !isFormValid ? "not-allowed" : "pointer",
                            transition: "all 0.3s ease",
                            boxShadow: isFormValid
                              ? "0 6px 15px rgba(245, 158, 11, 0.4)"
                              : "none",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          {isSubmittingReason ? (
                            <>
                              <div
                                className="loader"
                                style={{
                                  width: "16px",
                                  height: "16px",
                                  border: "2px solid var(--app-border)",
                                  borderTop: "2px solid #fff",
                                  borderRadius: "50%",
                                  animation: "spin 1s linear infinite",
                                }}
                              ></div>{" "}
                              Submitting...
                            </>
                          ) : (
                            <>
                              <i className="bi bi-floppy-fill"></i> Save
                            </>
                          )}
                        </button>
                      </>
                    ) : (
                      <div
                        style={{
                          textAlign: "center",
                          padding: "10px",
                          color: isDark ? "#10b981" : "var(--app-success)",
                          fontWeight: "bold",
                          fontSize: "clamp(10px, 2.5vw, 14px)",
                        }}
                      >
                        ✅ Reason has been successfully recorded for this
                        session. It will reset when the machine starts running
                        again.
                      </div>
                    )}
                  </div>
                )}

                {isCurrentlyLunch && !selectedMachine.is_producing && (
                  <div
                    style={{
                      background: "var(--app-input)",
                      border: "1px solid var(--app-border)",
                      color: isDark ? "#93c5fd" : "var(--app-primary)",
                      padding: "12px",
                      borderRadius: "10px",
                      textAlign: "center",
                      fontWeight: "800",
                      letterSpacing: "1px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "8px",
                      textTransform: "uppercase",
                      animation: "lunchBannerPulse 3s infinite",
                    }}
                  >
                    <span style={{ fontSize: "clamp(16px, 4vw, 24px)" }}>
                      🍽️
                    </span>{" "}
                    <span style={{ fontSize: "clamp(12px, 3vw, 18px)" }}>
                      LUNCH TIME BREAK
                    </span>
                  </div>
                )}

                <div
                  style={{
                    backgroundColor: "var(--app-input)",
                    padding: "clamp(12px, 3vw, 20px)",
                    borderRadius: "12px",
                    border: "1px solid var(--app-border)",
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 12px 0",
                      color: isDark ? "#10b981" : "var(--app-success)",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "clamp(14px, 3.5vw, 18px)",
                    }}
                  >
                    <span>⏱️</span> Live Session Timings
                  </h3>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(140px, 1fr))",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        padding: "clamp(10px, 2.5vw, 16px)",
                        background: "var(--app-input)",
                        borderRadius: "10px",
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: "clamp(9px, 2vw, 12px)",
                            color: "var(--app-text-muted)",
                          }}
                        >
                          Machine Turned ON
                        </div>
                        <div
                          style={{
                            fontSize: "clamp(14px, 4vw, 20px)",
                            fontWeight: "700",
                            color: isDark ? "#34d399" : "var(--app-success)",
                          }}
                        >
                          {selectedMachine.on_since || "--:--"}
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div
                          style={{
                            fontSize: "clamp(14px, 4vw, 20px)",
                            fontWeight: "700",
                            color: isDark ? "#34d399" : "var(--app-success)",
                          }}
                        >
                          {selectedMachine.on_duration_minutes || 0}
                        </div>
                        <div
                          style={{
                            fontSize: "clamp(8px, 2vw, 10px)",
                            color: "var(--app-text-muted)",
                          }}
                        >
                          minutes ago
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "clamp(10px, 2.5vw, 16px)",
                        background: "var(--app-input)",
                        borderRadius: "10px",
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: "clamp(9px, 2vw, 12px)",
                            color: "var(--app-text-muted)",
                          }}
                        >
                          First Count Received
                        </div>
                        <div
                          style={{
                            fontSize: "clamp(14px, 4vw, 20px)",
                            fontWeight: "700",
                            color: isDark ? "#60a5fa" : "var(--app-primary)",
                          }}
                        >
                          {selectedMachine.first_count_at || "--:--"}
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div
                          style={{
                            fontSize: "clamp(14px, 4vw, 20px)",
                            fontWeight: "700",
                            color: isDark ? "#60a5fa" : "var(--app-primary)",
                          }}
                        >
                          {selectedMachine.time_to_first_count || 0}
                        </div>
                        <div
                          style={{
                            fontSize: "clamp(8px, 2vw, 10px)",
                            color: "var(--app-text-muted)",
                          }}
                        >
                          min delay
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "clamp(10px, 2.5vw, 16px)",
                        background: "var(--app-input)",
                        borderRadius: "10px",
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: "clamp(9px, 2vw, 12px)",
                            color: "var(--app-text-muted)",
                          }}
                        >
                          Last Count This Hour
                        </div>
                        <div
                          style={{
                            fontSize: "clamp(14px, 4vw, 20px)",
                            fontWeight: "700",
                            color: "var(--app-warning)",
                          }}
                        >
                          {selectedMachine.last_activity || "Never"}
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div
                          style={{
                            fontSize: "clamp(13px, 3.5vw, 16px)",
                            fontWeight: "700",
                            color: "var(--app-warning)",
                          }}
                        >
                          {selectedMachine.current_hour_count} counts
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      marginTop: "12px",
                      padding: "clamp(8px, 2vw, 16px)",
                      background: "var(--app-input)",
                      borderRadius: "8px",
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "clamp(11px, 2.5vw, 14px)",
                    }}
                  >
                    <span style={{ color: "var(--app-text-muted)" }}>Status</span>
                    <span
                      style={{
                        fontWeight: "bold",
                        color: selectedMachine.is_producing
                          ? "#10b981"
                          : "#f59e0b",
                      }}
                    >
                      {selectedMachine.is_producing
                        ? "✅ Currently Producing"
                        : "⚠️ Idle / Offline"}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    textAlign: "center",
                    padding: "clamp(16px, 4vw, 30px)",
                    background: isDark ? "linear-gradient(145deg, #1e293b, #0f172a)" : "var(--app-input)",
                    borderRadius: "16px",
                    border: "1px solid var(--app-border)",
                    boxShadow: `inset 0 4px 20px rgba(0,0,0,0.5)`,
                  }}
                >
                  <div
                    style={{
                      fontSize: "clamp(10px, 2.5vw, 14px)",
                      color: "var(--app-text-muted)",
                      marginBottom: "4px",
                      fontWeight: "700",
                      textTransform: "uppercase",
                    }}
                  >
                    Current Hour Production
                  </div>
                  <div
                    style={{
                      fontSize: "clamp(28px, 8vw, 72px)",
                      fontWeight: "900",
                      color: getMachineColor(selectedMachine),
                      textShadow: `0 0 20px ${getMachineColor(
                        selectedMachine,
                      )}40`,
                      lineHeight: "1",
                    }}
                  >
                    {selectedMachine.current_hour_count || 0}
                  </div>
                  <div
                    style={{
                      fontSize: "clamp(9px, 2vw, 12px)",
                      color: "var(--app-text-muted)",
                      marginTop: "6px",
                    }}
                  >
                    Resets every hour at XX:00:00
                  </div>
                </div>

                <div
                  style={{
                  backgroundColor: "var(--app-input)",
                  padding: "clamp(12px, 3vw, 20px)",
                    borderRadius: "12px",
                    border: "1px solid var(--app-border)",
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 12px 0",
                      color: isDark ? "#3b82f6" : "var(--app-primary)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "clamp(14px, 3.5vw, 18px)",
                    }}
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    <span>Customer Information</span>
                  </h3>
                  <div
                    style={{
                      display: "grid",
                      gap: "8px",
                      fontSize: "clamp(11px, 2.5vw, 14px)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding:
                          "clamp(8px, 2vw, 12px) clamp(10px, 2.5vw, 16px)",
                        backgroundColor: "var(--app-input)",
                        borderRadius: "8px",
                      }}
                    >
                      <span style={{ color: "var(--app-text-muted)" }}>Customer</span>
                      <span style={{ fontWeight: "bold", color: "var(--app-text)" }}>
                        {selectedMachine.tool_customer || "N/A"}
                      </span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding:
                          "clamp(8px, 2vw, 12px) clamp(10px, 2.5vw, 16px)",
                        backgroundColor: "var(--app-input)",
                        borderRadius: "8px",
                      }}
                    >
                      <span style={{ color: "var(--app-text-muted)" }}>Model</span>
                      <span style={{ fontWeight: "bold", color: "var(--app-text)" }}>
                        {selectedMachine.tool_model || "N/A"}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--app-input)",
                    padding: "clamp(12px, 3vw, 20px)",
                    borderRadius: "12px",
                    border: "1px solid var(--app-border)",
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 12px 0",
                      color: isDark ? "#10b981" : "var(--app-success)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "clamp(14px, 3.5vw, 18px)",
                    }}
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                    </svg>
                    <span>Tool Information</span>
                  </h3>
                  <div
                    style={{
                      display: "grid",
                      gap: "8px",
                      fontSize: "clamp(11px, 2.5vw, 14px)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding:
                          "clamp(8px, 2vw, 12px) clamp(10px, 2.5vw, 16px)",
                        backgroundColor: "var(--app-input)",
                        borderRadius: "8px",
                      }}
                    >
                      <span style={{ color: "var(--app-text-muted)" }}>Part Name</span>
                      <span
                        style={{
                          fontWeight: "bold",
                          color: "var(--app-text)",
                          textAlign: "right",
                        }}
                      >
                        {selectedMachine.tool_part_name || "N/A"}
                      </span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding:
                          "clamp(8px, 2vw, 12px) clamp(10px, 2.5vw, 16px)",
                        backgroundColor: "var(--app-input)",
                        borderRadius: "8px",
                      }}
                    >
                      <span style={{ color: "var(--app-text-muted)" }}>Tool Name</span>
                      <span
                        style={{
                          fontWeight: "bold",
                          color: "var(--app-text)",
                          textAlign: "right",
                        }}
                      >
                        {selectedMachine.tool_name || "N/A"}
                      </span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding:
                          "clamp(8px, 2vw, 12px) clamp(10px, 2.5vw, 16px)",
                        backgroundColor: "var(--app-input)",
                        borderRadius: "8px",
                      }}
                    >
                      <span style={{ color: "var(--app-text-muted)" }}>Part Number</span>
                      <span
                        style={{
                          fontWeight: "bold",
                          color: "var(--app-text)",
                          textAlign: "right",
                        }}
                      >
                        {selectedMachine.tool_part_number || "N/A"}
                      </span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding:
                          "clamp(8px, 2vw, 12px) clamp(10px, 2.5vw, 16px)",
                        backgroundColor: "var(--app-input)",
                        borderRadius: "8px",
                      }}
                    >
                      <span style={{ color: "var(--app-text-muted)" }}>Shut Height</span>
                      <span style={{ fontWeight: "bold", color: "var(--app-text)" }}>
                        {formatShutHeightDisplay(selectedMachine.shut_height)}
                      </span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding:
                          "clamp(8px, 2vw, 12px) clamp(10px, 2.5vw, 16px)",
                        backgroundColor: "var(--app-input)",
                        borderRadius: "8px",
                      }}
                    >
                      <span style={{ color: "var(--app-text-muted)" }}>Tool ID</span>
                      <span
                        style={{
                          fontWeight: "bold",
                          color: isDark ? "#10b981" : "var(--app-success)",
                          wordBreak: "break-all",
                          textAlign: "right",
                          maxWidth: "60%",
                        }}
                      >
                        {selectedMachine.tool_id ||
                          selectedMachine.current_tool_id ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* MACHINE INFORMATION SECTION WITH DYNAMIC MAP */}
                <div
                  style={{
                    backgroundColor: "var(--app-input)",
                    padding: "clamp(12px, 3vw, 20px)",
                    borderRadius: "12px",
                    border: "1px solid var(--app-border)",
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 12px 0",
                      color: "var(--app-warning)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "clamp(14px, 3.5vw, 18px)",
                    }}
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path>
                      <path d="M17 18h1"></path>
                      <path d="M12 18h1"></path>
                      <path d="M7 18h1"></path>
                    </svg>
                    <span>Machine Information</span>
                  </h3>
                  <div
                    style={{
                      display: "grid",
                      gap: "8px",
                      fontSize: "clamp(11px, 2.5vw, 14px)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding:
                          "clamp(8px, 2vw, 12px) clamp(10px, 2.5vw, 16px)",
                        backgroundColor: "var(--app-input)",
                        borderRadius: "8px",
                      }}
                    >
                      <span style={{ color: "var(--app-text-muted)" }}>Machine Company</span>
                      <span
                        style={{
                          fontWeight: "bold",
                          color: "var(--app-text)",
                          textAlign: "right",
                        }}
                      >
                        {getMachineSpec(selectedMachine.machine_no).company}
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding:
                          "clamp(8px, 2vw, 12px) clamp(10px, 2.5vw, 16px)",
                        backgroundColor: "var(--app-input)",
                        borderRadius: "8px",
                      }}
                    >
                      <span style={{ color: "var(--app-text-muted)" }}>Machine Capacity</span>
                      <span
                        style={{
                          fontWeight: "bold",
                          color: "var(--app-warning)",
                          textAlign: "right",
                        }}
                      >
                        {getMachineSpec(selectedMachine.machine_no).capacity !==
                          "N/A"
                          ? `${getMachineSpec(selectedMachine.machine_no)
                            .capacity
                          } TON`
                          : "N/A TON"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* FIXED RESPONSIVE BOTTOM GRID START */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
                    gap: "10px",
                  }}
                >
                  <div
                    style={{
                      padding: "clamp(12px, 3vw, 20px) 10px",
                      background: "var(--app-input)",
                      borderRadius: "12px",
                      border: "1px solid var(--app-border)",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "clamp(9px, 2vw, 11px)",
                        color: "var(--app-text-muted)",
                        letterSpacing: "1px",
                        marginBottom: "6px",
                      }}
                    >
                      LAST HOUR
                    </div>
                    <div
                      style={{
                        fontSize: "clamp(16px, 4vw, 36px)",
                        fontWeight: "800",
                        color: "var(--app-text)",
                      }}
                    >
                      {selectedMachine.last_hour_count || 0}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "clamp(12px, 3vw, 20px) 10px",
                      background: "var(--app-input)",
                      borderRadius: "12px",
                      border: "1px solid var(--app-border)",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "clamp(9px, 2vw, 11px)",
                        color: "var(--app-text-muted)",
                        letterSpacing: "1px",
                        marginBottom: "6px",
                      }}
                    >
                      CUMULATIVE
                    </div>
                    <div
                      style={{
                        fontSize: "clamp(16px, 4vw, 36px)",
                        fontWeight: "800",
                        color: isDark ? "#10b981" : "var(--app-success)",
                        wordBreak: "break-word",
                      }}
                    >
                      {selectedMachine.cumulative_count || 0}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "clamp(12px, 3vw, 20px) 10px",
                      background: "var(--app-input)",
                      borderRadius: "12px",
                      border: "1px solid var(--app-border)",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "clamp(9px, 2vw, 11px)",
                        color: "var(--app-text-muted)",
                        letterSpacing: "1px",
                        marginBottom: "6px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {getVisibleIdealMode(selectedMachine)} IDEAL
                    </div>
                    <div
                      style={{
                        fontSize: "clamp(14px, 3.5vw, 30px)",
                        fontWeight: "800",
                        color: isDark ? "#f59e0b" : "var(--app-warning)",
                      }}
                    >
                      {getVisibleIdealDisplay(
                        selectedMachine,
                        liveIdleSeconds[selectedMachine.machine_no] || 0,
                      )}
                    </div>
                  </div>
                </div>
                {/* FIXED RESPONSIVE BOTTOM GRID END */}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
