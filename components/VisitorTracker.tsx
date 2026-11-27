import React, { useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { CONTACT_CONFIG } from '../constants';

// ─── Browser Detection ──────────────────────────────────────────────────────

const getBrowser = (): string => {
    const ua = navigator.userAgent;
    if (ua.includes('Firefox')) return 'Firefox';
    if (ua.includes('SamsungBrowser')) return 'Samsung Browser';
    if (ua.includes('Opera') || ua.includes('OPR')) return 'Opera';
    if (ua.includes('Trident')) return 'Internet Explorer';
    if (ua.includes('Edg')) return 'Microsoft Edge';
    if (ua.includes('Chrome')) return 'Chrome';
    if (ua.includes('Safari')) return 'Safari';
    return 'Unknown Browser';
};

// ─── Browser Version ────────────────────────────────────────────────────────

const getBrowserVersion = (): string => {
    const ua = navigator.userAgent;
    const patterns: Array<[string, RegExp]> = [
        ['Firefox', /Firefox\/([\d.]+)/],
        ['Edge', /Edg\/([\d.]+)/],
        ['Chrome', /Chrome\/([\d.]+)/],
        ['Safari', /Version\/([\d.]+)/],
        ['Opera', /OPR\/([\d.]+)/],
    ];
    for (const [, regex] of patterns) {
        const match = ua.match(regex);
        if (match) return match[1];
    }
    return 'Unknown';
};

// ─── OS Detection ───────────────────────────────────────────────────────────

const getOS = (): string => {
    const ua = navigator.userAgent;
    if (ua.includes('Win')) return 'Windows';
    if (ua.includes('Mac')) return 'macOS';
    if (ua.includes('CrOS')) return 'ChromeOS';
    if (ua.includes('Linux')) return 'Linux';
    if (ua.includes('Android')) return 'Android';
    if (ua.includes('iPhone') || ua.includes('iPad')) return 'iOS';
    return 'Unknown OS';
};

// ─── Device Type ────────────────────────────────────────────────────────────

const getDeviceType = (): string => {
    const ua = navigator.userAgent;
    if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) return 'Tablet';
    if (/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk|Windows Phone/i.test(ua)) return 'Mobile';
    return 'Desktop';
};

// ─── Screen Info ────────────────────────────────────────────────────────────

const getScreenInfo = (): string => {
    const w = window.screen.width;
    const h = window.screen.height;
    const dpr = window.devicePixelRatio || 1;
    const colorDepth = window.screen.colorDepth;
    return `${w}x${h} @${dpr}x (${colorDepth}-bit)`;
};

// ─── Connection Info ────────────────────────────────────────────────────────

interface NetworkInfo {
    effectiveType?: string;
    downlink?: number;
    rtt?: number;
    saveData?: boolean;
}

const getConnectionInfo = (): string => {
    const conn = (navigator as unknown as { connection?: NetworkInfo }).connection;
    if (!conn) return 'Unknown';
    const parts: string[] = [];
    if (conn.effectiveType) parts.push(conn.effectiveType.toUpperCase());
    if (conn.downlink) parts.push(`${conn.downlink}Mbps`);
    if (conn.rtt) parts.push(`${conn.rtt}ms RTT`);
    if (conn.saveData) parts.push('DataSaver ON');
    return parts.length > 0 ? parts.join(' | ') : 'Unknown';
};

// ─── Hardware Info ──────────────────────────────────────────────────────────

const getHardwareInfo = (): string => {
    const cores = navigator.hardwareConcurrency || 0;
    const memory = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 0;
    const touch = navigator.maxTouchPoints > 0;
    const parts: string[] = [];
    if (cores > 0) parts.push(`${cores} cores`);
    if (memory > 0) parts.push(`${memory}GB RAM`);
    parts.push(touch ? 'Touch: Yes' : 'Touch: No');
    return parts.join(' | ');
};

// ─── Battery Info ───────────────────────────────────────────────────────────

interface BatteryStatus {
    level: number;
    charging: boolean;
}

const getBatteryInfo = async (): Promise<string> => {
    try {
        const getBattery = (navigator as unknown as { getBattery?: () => Promise<BatteryStatus> }).getBattery;
        if (!getBattery) return 'N/A';
        const battery = await getBattery.call(navigator);
        return `${Math.round(battery.level * 100)}% ${battery.charging ? '(Charging)' : '(Not Charging)'}`;
    } catch {
        return 'N/A';
    }
};

// ─── Ad Blocker Detection ───────────────────────────────────────────────────

const detectAdBlocker = async (): Promise<boolean> => {
    try {
        const response = await fetch('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js', {
            method: 'HEAD',
            mode: 'no-cors',
        });
        return false;
    } catch {
        return true;
    }
};

// ─── Geolocation via IP ─────────────────────────────────────────────────────

interface GeoData {
    ip: string;
    city: string;
    region: string;
    country: string;
    loc: string;       // "lat,lon"
    org: string;        // ISP
    timezone: string;
    postal: string;
}

const getGeoLocation = async (): Promise<GeoData | null> => {
    try {
        // Using ipinfo.io free tier (50k/month, no key needed for basic)
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        const response = await fetch('https://ipinfo.io/json?token=', {
            signal: controller.signal,
        });
        clearTimeout(timeoutId);
        if (!response.ok) return null;
        const data = await response.json();
        return data as GeoData;
    } catch {
        return null;
    }
};

// ─── Format Timestamp ───────────────────────────────────────────────────────

const getFormattedTime = (): string => {
    return new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'full',
        timeStyle: 'medium'
    });
};

// ─── Component ──────────────────────────────────────────────────────────────

const VisitorTracker: React.FC = () => {
    const hasSent = useRef(false);

    useEffect(() => {
        if (hasSent.current) return;

        const alreadyTracked = sessionStorage.getItem('visitor_tracked');
        if (alreadyTracked) return;

        const trackVisitor = async () => {
            hasSent.current = true;
            sessionStorage.setItem('visitor_tracked', 'true');

            // Fetch all data concurrently
            const [geoData, batteryInfo, hasAdBlocker] = await Promise.all([
                getGeoLocation(),
                getBatteryInfo(),
                detectAdBlocker(),
            ]);

            // Build enriched fields — concatenate into existing template fields
            const deviceBase = getDeviceType();
            const hardwareInfo = getHardwareInfo();
            const osInfo = getOS();
            const browserBase = getBrowser();
            const browserVer = getBrowserVersion();
            const connInfo = getConnectionInfo();
            const screenInfo = getScreenInfo();

            // Location string built from geo data
            const locationStr = geoData
                ? `${geoData.city}, ${geoData.region}, ${geoData.country} (${geoData.postal || 'N/A'})`
                : 'Location unavailable';

            const coordsStr = geoData?.loc || 'N/A';
            const ispStr = geoData?.org || 'N/A';
            const ipStr = geoData?.ip || 'N/A';

            // ── Concatenate into existing EmailJS fields ──
            // device: "Desktop | 8 cores | 16GB RAM | Touch: No"
            const device = `${deviceBase} | ${hardwareInfo}`;

            // os: "macOS | Battery: 85% (Charging) | AdBlock: No"
            const os = `${osInfo} | Battery: ${batteryInfo} | AdBlock: ${hasAdBlocker ? 'Yes' : 'No'}`;

            // browser: "Chrome v124.0 | 4G | 10Mbps | 50ms RTT"
            const browser = `${browserBase} v${browserVer} | ${connInfo}`;

            // screen: "1920x1080 @2x (24-bit)"
            const screen = screenInfo;

            // language: "en-US | Langs: en-US, en, hi"
            const language = `${navigator.language} | Langs: ${navigator.languages?.join(', ') || navigator.language}`;

            // timezone: "Asia/Kolkata | 📍 Ahmedabad, Gujarat, IN (380001) | Coords: 23.03,72.58"
            const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
            const geoTz = geoData?.timezone || localTz;
            const timezone = `${geoTz} | 📍 ${locationStr} | Coords: ${coordsStr}`;

            // referrer: "https://google.com | IP: 103.x.x.x | ISP: AS1234 Jio"
            const referrerBase = document.referrer || 'Direct Visit';
            const referrer = `${referrerBase} | IP: ${ipStr} | ISP: ${ispStr}`;

            // page: current URL
            const page = window.location.href;

            // timestamp: formatted time
            const timestamp = getFormattedTime();

            const visitorInfo = {
                device,
                os,
                browser,
                screen,
                language,
                timezone,
                referrer,
                page,
                timestamp,
            };

            const { emailjsMain } = CONTACT_CONFIG;

            try {
                await emailjs.send(
                    emailjsMain.serviceId,
                    emailjsMain.visitorTemplateId,
                    visitorInfo,
                    emailjsMain.publicKey
                );
            } catch {
                // Silently fail — don't disrupt user experience
            }
        };

        // Delay to not block initial page load / LCP
        const timer = setTimeout(trackVisitor, 3000);
        return () => clearTimeout(timer);
    }, []);

    return null;
};

export default VisitorTracker;

