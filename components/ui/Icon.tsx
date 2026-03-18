import React from "react";
import { StyleSheet } from "react-native";
import Svg, {
    Circle,
    Line,
    Path,
    Polygon,
    Polyline,
    Rect,
} from "react-native-svg";
import { useApp } from "../../context/AppContext";
import type { IconProps } from "../../types";

/**
 * Icon component - renders SVG icons with proper multi-element support
 */
export function Icon({ name, size = 20, color }: IconProps) {
  const { theme } = useApp();
  const iconColor = color || theme.text;

  const svgProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
  };

  // Icon definitions as JSX
  switch (name) {
    case "home":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          <Polyline points="9 22 9 12 15 12 15 22" />
        </Svg>
      );

    case "map":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
          <Line x1="8" y1="2" x2="8" y2="18" />
          <Line x1="16" y1="6" x2="16" y2="22" />
        </Svg>
      );

    case "calendar":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Rect x="3" y="4" width="18" height="18" rx="2" />
          <Line x1="16" y1="2" x2="16" y2="6" />
          <Line x1="8" y1="2" x2="8" y2="6" />
          <Line x1="3" y1="10" x2="21" y2="10" />
        </Svg>
      );

    case "users":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
          <Circle cx="9" cy="7" r="4" />
          <Path d="M23 21v-2a4 4 0 00-3-3.87" />
          <Path d="M16 3.13a4 4 0 010 7.75" />
        </Svg>
      );

    case "bot":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Rect x="3" y="11" width="18" height="11" rx="2" />
          <Path d="M7 11V7a5 5 0 0110 0v4" />
          <Line x1="12" y1="3" x2="12" y2="5" />
          <Circle cx="9" cy="16" r="1" fill={iconColor} />
          <Circle cx="15" cy="16" r="1" fill={iconColor} />
        </Svg>
      );

    case "settings":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Circle cx="12" cy="12" r="3" />
          <Path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
        </Svg>
      );

    case "bell":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <Path d="M13.73 21a2 2 0 01-3.46 0" />
        </Svg>
      );

    case "bus":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Rect x="1" y="6" width="22" height="13" rx="2" />
          <Path d="M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
          <Line x1="1" y1="11" x2="23" y2="11" />
          <Circle cx="7" cy="19" r="1" fill={iconColor} />
          <Circle cx="17" cy="19" r="1" fill={iconColor} />
        </Svg>
      );

    case "zap":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </Svg>
      );

    case "droplet":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
        </Svg>
      );

    case "cloud":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" />
        </Svg>
      );

    case "navigation":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Polygon points="3 11 22 2 13 21 11 13 3 11" />
        </Svg>
      );

    case "clock":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Circle cx="12" cy="12" r="10" />
          <Polyline points="12 6 12 12 16 14" />
        </Svg>
      );

    case "pin":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
          <Circle cx="12" cy="10" r="3" />
        </Svg>
      );

    case "send":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Line x1="22" y1="2" x2="11" y2="13" />
          <Polygon points="22 2 15 22 11 13 2 9 22 2" />
        </Svg>
      );

    case "trending":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <Polyline points="17 6 23 6 23 12" />
        </Svg>
      );

    case "wifi":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M5 12.55a11 11 0 0114.08 0" />
          <Path d="M1.42 9a16 16 0 0121.16 0" />
          <Path d="M8.53 16.11a6 6 0 016.95 0" />
          <Line x1="12" y1="20" x2="12.01" y2="20" />
        </Svg>
      );

    case "chevron":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Polyline points="9 18 15 12 9 6" />
        </Svg>
      );

    case "chevronLeft":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Polyline points="15 18 9 12 15 6" />
        </Svg>
      );

    case "search":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Circle cx="11" cy="11" r="8" />
          <Line x1="21" y1="21" x2="16.65" y2="16.65" />
        </Svg>
      );

    case "plus":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Line x1="12" y1="5" x2="12" y2="19" />
          <Line x1="5" y1="12" x2="19" y2="12" />
        </Svg>
      );

    case "atm":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Rect x="1" y="4" width="22" height="16" rx="2" />
          <Line x1="1" y1="10" x2="23" y2="10" />
        </Svg>
      );

    case "palette":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Circle cx="13.5" cy="6.5" r="0.5" fill={iconColor} />
          <Circle cx="17.5" cy="10.5" r="0.5" fill={iconColor} />
          <Circle cx="8.5" cy="7.5" r="0.5" fill={iconColor} />
          <Circle cx="6.5" cy="12.5" r="0.5" fill={iconColor} />
          <Path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8z" />
        </Svg>
      );

    case "shield":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </Svg>
      );

    case "user":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
          <Circle cx="12" cy="7" r="4" />
        </Svg>
      );

    case "edit":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
          <Path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
        </Svg>
      );

    case "logout":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
          <Polyline points="16 17 21 12 16 7" />
          <Line x1="21" y1="12" x2="9" y2="12" />
        </Svg>
      );

    case "check":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Polyline points="20 6 9 17 4 12" />
        </Svg>
      );

    case "info":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Circle cx="12" cy="12" r="10" />
          <Line x1="12" y1="16" x2="12" y2="12" />
          <Line x1="12" y1="8" x2="12.01" y2="8" />
        </Svg>
      );

    case "arrowRight":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Line x1="5" y1="12" x2="19" y2="12" />
          <Polyline points="12 5 19 12 12 19" />
        </Svg>
      );

    case "graduationCap":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <Path d="M6 12v5c3 3 9 3 12 0v-5" />
        </Svg>
      );

    case "mapPin":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
          <Circle cx="12" cy="10" r="3" />
        </Svg>
      );

    case "bookOpen":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
          <Path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
        </Svg>
      );

    case "smartphone":
      return (
        <Svg {...svgProps} fill="none" stroke={iconColor} strokeWidth={2}>
          <Rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <Line x1="12" y1="18" x2="12.01" y2="18" />
        </Svg>
      );

    case "star":
      return (
        <Svg {...svgProps} fill={iconColor}>
          <Polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </Svg>
      );

    default:
      return null;
  }
}

const styles = StyleSheet.create({});
