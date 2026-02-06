"use client";

import { useState, useEffect } from "react";
import { Headset, MonitorPlay, Wifi, AlertCircle } from "lucide-react";

export function VRLauncher() {
  const [vrSupported, setVrSupported] = useState(false);
  const [checking, setChecking] = useState(true);
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    const checkVR = async () => {
      try {
        if ("xr" in navigator) {
          const xr = (navigator as Navigator & { xr: { isSessionSupported: (mode: string) => Promise<boolean> } }).xr;
          const supported = await xr.isSessionSupported("immersive-vr");
          setVrSupported(supported);
        }
      } catch {
        setVrSupported(false);
      }
      setChecking(false);
    };
    checkVR();
  }, []);

  const launchVR = async () => {
    setLaunching(true);
    try {
      if ("xr" in navigator) {
        const xr = (navigator as Navigator & { xr: { requestSession: (mode: string, options?: object) => Promise<unknown> } }).xr;
        await xr.requestSession("immersive-vr", {
          requiredFeatures: ["local-floor"],
        });
      }
    } catch {
      // VR session request failed or was cancelled
    }
    setLaunching(false);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* VR Status */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-sm font-semibold text-foreground">
          VR Connection Status
        </h3>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between rounded-lg bg-secondary/30 px-4 py-3">
            <div className="flex items-center gap-3">
              <Headset className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  VR Headset
                </p>
                <p className="text-xs text-muted-foreground">
                  WebXR Immersive VR
                </p>
              </div>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                checking
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : vrSupported
                  ? "bg-green-500/10 text-green-400 border border-green-500/20"
                  : "bg-secondary text-muted-foreground border border-border"
              }`}
            >
              {checking ? "Detecting..." : vrSupported ? "Connected" : "Not detected"}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-secondary/30 px-4 py-3">
            <div className="flex items-center gap-3">
              <MonitorPlay className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  Desktop Mode
                </p>
                <p className="text-xs text-muted-foreground">
                  3D viewer in browser
                </p>
              </div>
            </div>
            <span className="rounded-full bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-0.5 text-[10px] font-medium">
              Available
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-secondary/30 px-4 py-3">
            <div className="flex items-center gap-3">
              <Wifi className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  WebXR API
                </p>
                <p className="text-xs text-muted-foreground">
                  Browser support status
                </p>
              </div>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                "xr" in navigator
                  ? "bg-green-500/10 text-green-400 border border-green-500/20"
                  : "bg-destructive/10 text-destructive border border-destructive/20"
              }`}
            >
              {"xr" in navigator ? "Supported" : "Not supported"}
            </span>
          </div>
        </div>
      </div>

      {/* Launch buttons */}
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={launchVR}
          disabled={!vrSupported || launching}
          className="flex items-center justify-center gap-3 rounded-xl bg-accent px-6 py-4 text-sm font-semibold text-accent-foreground transition-all hover:shadow-lg hover:shadow-accent/20 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Headset className="h-5 w-5" />
          {launching ? "Launching VR Session..." : "Launch Immersive VR"}
        </button>

        {!vrSupported && !checking && (
          <div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
            <AlertCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
            <div>
              <p className="text-xs font-medium text-foreground">
                VR headset not detected
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Connect a compatible VR headset (Meta Quest, Valve Index, HTC
                Vive) and use a WebXR-compatible browser like Chrome or Edge.
                You can still explore in desktop 3D mode above.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
