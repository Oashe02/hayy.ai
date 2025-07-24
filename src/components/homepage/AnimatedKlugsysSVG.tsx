"use client";

import { motion, useAnimation, useAnimationControls } from "framer-motion";
import { useEffect } from "react";

const KlugsysSVG = ({ className = "", ...props }) => {
	return (
		<div className={`h-full w-full ${className}`} {...props}>
			<svg
				id="Layer_2"
				xmlns="http://www.w3.org/2000/svg"
				xmlnsXlink="http://www.w3.org/1999/xlink"
				viewBox="0 0 3565.42 2528"
				className="h-full w-full"
			>
				<defs>
					<style>{`
            .cls-1{fill:url(#linear-gradient-2);}
            .cls-2{fill:url(#linear-gradient-51);}
            .cls-3,.cls-4{fill:#fff;}
            .cls-5{fill:url(#linear-gradient-17);}
            .cls-6{fill:url(#linear-gradient-43);}
            .cls-7{fill:url(#linear-gradient-15);}
            .cls-8{fill:url(#linear-gradient-18);}
            .cls-9{fill:url(#linear-gradient-40);}
            .cls-10{fill:url(#linear-gradient-28);}
            .cls-11{fill:url(#linear-gradient-14);}
            .cls-12{fill:url(#linear-gradient-36);}
            .cls-13{fill:url(#linear-gradient-20);}
            .cls-14{fill:url(#linear-gradient-6);}
            .cls-15{fill:#bbcbff;}
            .cls-16{fill:#f8c655;}
            .cls-17{fill:url(#linear-gradient-35);}
            .cls-18{fill:url(#linear-gradient-48);}
            .cls-19{fill:url(#linear-gradient-32);}
            .cls-20{fill:url(#linear-gradient-11);}
            .cls-21{fill:url(#linear-gradient-50);}
            .cls-22{fill-rule:evenodd;}
            .cls-22,.cls-23{fill:#7892ff;}
            .cls-24{fill:#444ce1;}
            .cls-25{fill:url(#linear-gradient-39);}
            .cls-26{fill:url(#linear-gradient-10);}
            .cls-27{stroke-width:3.6px;}
            .cls-27,.cls-28,.cls-29,.cls-30{fill:none;opacity:.5;}
            .cls-27,.cls-29,.cls-30{stroke:#444ce1;stroke-miterlimit:10;}
            .cls-27,.cls-29,.cls-30,.cls-4{isolation:isolate;}
            .cls-31{fill:url(#linear-gradient-49);}
            .cls-32{fill:url(#linear-gradient-37);}
            .cls-33{fill:url(#linear-gradient-16);}
            .cls-34{fill:url(#linear-gradient-31);}
            .cls-35{fill:#2534c1;}
            .cls-36{fill:#c2d1f7;}
            .cls-37{fill:url(#linear-gradient-41);}
            .cls-38{fill:#2a2ee3;}
            .cls-39{fill:url(#linear-gradient-21);}
            .cls-40{fill:url(#linear-gradient-25);}
            .cls-41{fill:url(#linear-gradient-5);}
            .cls-42{fill:url(#linear-gradient-45);}
            .cls-43{fill:url(#linear-gradient-34);}
            .cls-29{stroke-width:4.77px;}
            .cls-30{stroke-width:3.33px;}
            .cls-44{fill:url(#linear-gradient-7);}
            .cls-45{fill:url(#linear-gradient-24);}
            .cls-46{fill:url(#linear-gradient-9);}
            .cls-47{fill:url(#linear-gradient-22);}
            .cls-48{fill:url(#linear-gradient-42);}
            .cls-49{fill:url(#linear-gradient-3);}
            .cls-50{fill:url(#linear-gradient);}
            .cls-51{fill:url(#linear-gradient-27);}
            .cls-52{fill:url(#linear-gradient-33);}
            .cls-53{fill:url(#linear-gradient-38);}
            .cls-54{fill:url(#linear-gradient-29);}
            .cls-55{fill:url(#linear-gradient-30);}
            .cls-56{fill:url(#linear-gradient-23);}
            .cls-57{fill:url(#linear-gradient-19);}
            .cls-58{fill:url(#linear-gradient-4);}
            .cls-59{fill:url(#linear-gradient-8);}
            .cls-4{opacity:.2;}
            .cls-60{fill:url(#linear-gradient-44);}
            .cls-61{fill:url(#linear-gradient-47);}
            .cls-62{fill:url(#linear-gradient-46);}
            .cls-63{fill:url(#linear-gradient-12);}
            .cls-64{fill:url(#linear-gradient-13);}
            .cls-65{fill:url(#linear-gradient-26);}
          `}</style>
					<linearGradient
						id="linear-gradient"
						x1="292"
						y1="1015.5"
						x2="292"
						y2="1285.4"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-2"
						x1="472.09"
						y1="1017.55"
						x2="472.09"
						y2="1232.55"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-3"
						x1="652.18"
						y1="1011.29"
						x2="652.18"
						y2="1394.03"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-4"
						x1="832.29"
						y1="1007.08"
						x2="832.29"
						y2="1502.67"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-5"
						x1="44.99"
						y1="1908.21"
						x2="44.99"
						y2="1936.86"
						gradientTransform="translate(-1879.24 585.86) rotate(89.27) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-6"
						x1="144.45"
						y1="1908.21"
						x2="144.45"
						y2="1936.86"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-7"
						x1="243.91"
						y1="1908.21"
						x2="243.91"
						y2="1936.86"
						gradientTransform="translate(-1692.35 499.27) rotate(85.93) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#1d27e1" />
						<stop offset="1" stopColor="#456eef" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-8"
						x1="510.06"
						y1="244.98"
						x2="296.83"
						y2="533.94"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-9"
						x1="850.68"
						y1="289.01"
						x2="658.28"
						y2="549.74"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-10"
						x1="655.98"
						y1="497"
						x2="814.61"
						y2="497"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-11"
						x1="1100.8"
						y1="1053.04"
						x2="1100.8"
						y2="1303.48"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-12"
						x1="1092.33"
						y1="1442.02"
						x2="1092.33"
						y2="1692.46"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-13"
						x1="2055.69"
						y1="2259.08"
						x2="2055.69"
						y2="2530"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-14"
						x1="3360.3"
						y1="315.51"
						x2="3360.3"
						y2="674.25"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-15"
						x1="162.87"
						y1="332.58"
						x2="308.71"
						y2="332.58"
						gradientTransform="translate(2579.45 2352.62) rotate(168.58)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#fff" />
						<stop offset="1" stopColor="#c4d4f7" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-16"
						x1="163.2"
						y1="621.95"
						x2="322.23"
						y2="621.95"
						gradientTransform="translate(2579.45 2352.62) rotate(168.58)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#fff" />
						<stop offset="1" stopColor="#c4d4f7" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-17"
						x1="59.65"
						y1="472.95"
						x2="205.55"
						y2="472.95"
						gradientTransform="translate(2456.98 2410.22) rotate(171.84)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-18"
						x1="-119.29"
						y1="275.58"
						x2="26.55"
						y2="275.58"
						gradientTransform="translate(1279.14 2352.62) rotate(11.42) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#fff" />
						<stop offset="1" stopColor="#c4d4f7" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-19"
						x1="-118.96"
						y1="564.96"
						x2="40.06"
						y2="564.96"
						gradientTransform="translate(1279.14 2352.62) rotate(11.42) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#fff" />
						<stop offset="1" stopColor="#c4d4f7" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-20"
						x1="-225.3"
						y1="432.09"
						x2="-79.4"
						y2="432.09"
						gradientTransform="translate(1401.61 2410.22) rotate(8.16) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-21"
						x1="353.36"
						y1="1016.44"
						x2="353.36"
						y2="-290.16"
						gradientTransform="translate(2138.73 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#fff" />
						<stop offset=".23" stopColor="#fbfcfe" />
						<stop offset=".45" stopColor="#f0f3fd" />
						<stop offset=".65" stopColor="#dee5fb" />
						<stop offset=".85" stopColor="#c4d0f8" />
						<stop offset="1" stopColor="#abbdf6" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-22"
						x1="353.35"
						y1="757.74"
						x2="353.35"
						y2="239.97"
						gradientTransform="translate(2138.73 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#fff" />
						<stop offset="1" stopColor="#abbdf6" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-23"
						x1="353.37"
						y1="786.98"
						x2="353.37"
						y2="864.53"
						gradientTransform="translate(2138.73 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-24"
						x1="1611"
						y1="620.85"
						x2="1611"
						y2="714.07"
						gradientTransform="translate(-2 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-25"
						x1="1611"
						y1="631.28"
						x2="1611"
						y2="703.64"
						gradientTransform="translate(-2 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-26"
						x1="-1730.83"
						y1="4119.09"
						x2="-1620.69"
						y2="4119.09"
						gradientTransform="translate(-2334.77 195.23) rotate(-90)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#fff" />
						<stop offset="1" stopColor="#c4d4f7" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-27"
						x1="-1720.4"
						y1="4119.09"
						x2="-1631.13"
						y2="4119.09"
						gradientTransform="translate(-2334.77 195.23) rotate(-90)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-28"
						x1="179.09"
						y1="620.85"
						x2="179.09"
						y2="714.07"
						gradientTransform="translate(2138.73 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#fff" />
						<stop offset="1" stopColor="#c4d4f7" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-29"
						x1="179.09"
						y1="631.28"
						x2="179.09"
						y2="703.64"
						gradientTransform="translate(2138.73 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-30"
						x1="-1051.09"
						y1="4520.56"
						x2="-851.2"
						y2="4520.56"
						gradientTransform="translate(-2334.78 195.22) rotate(-90)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset=".17" stopColor="#c9d5f9" />
						<stop offset=".35" stopColor="#e1e7fb" />
						<stop offset=".53" stopColor="#f1f4fd" />
						<stop offset=".74" stopColor="#fbfcfe" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-31"
						x1="-1048.07"
						y1="3088.56"
						x2="-848.18"
						y2="3088.56"
						gradientTransform="translate(4473.51 195.23) rotate(-90) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset=".17" stopColor="#c9d5f9" />
						<stop offset=".35" stopColor="#e1e7fb" />
						<stop offset=".53" stopColor="#f1f4fd" />
						<stop offset=".74" stopColor="#fbfcfe" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-32"
						x1="1785.37"
						y1="1704.78"
						x2="1785.37"
						y2="1037.81"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#fff" />
						<stop offset=".26" stopColor="#fbfcfe" />
						<stop offset=".47" stopColor="#f1f4fd" />
						<stop offset=".65" stopColor="#e1e7fb" />
						<stop offset=".83" stopColor="#c9d5f9" />
						<stop offset="1" stopColor="#abbdf6" />
						<stop offset="1" stopColor="#abbdf6" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-33"
						x1="1785.36"
						y1="1337.18"
						x2="1785.36"
						y2="904.77"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#fff" />
						<stop offset=".23" stopColor="#fbfcfe" />
						<stop offset=".45" stopColor="#f0f3fd" />
						<stop offset=".65" stopColor="#dee5fb" />
						<stop offset=".85" stopColor="#c4d0f8" />
						<stop offset="1" stopColor="#abbdf6" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-34"
						x1="353.36"
						y1="1578.42"
						x2="353.36"
						y2="1181.7"
						gradientTransform="translate(2138.73 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#456eef" />
						<stop offset="1" stopColor="#1d27e1" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-35"
						x1="247.07"
						y1="1371.73"
						x2="247.07"
						y2="1486.59"
						gradientTransform="translate(2138.73 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-36"
						x1="-285.74"
						y1="1371.73"
						x2="-285.74"
						y2="1486.59"
						gradientTransform="translate(1953.12 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-37"
						x1="359.21"
						y1="1245.74"
						x2="359.21"
						y2="1323.06"
						gradientTransform="translate(2138.73 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#c4d4f7" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-38"
						x1="2547.51"
						y1="1703.23"
						x2="2547.51"
						y2="1731.88"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-39"
						x1="2646.97"
						y1="1703.23"
						x2="2646.97"
						y2="1731.88"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-40"
						x1="2746.43"
						y1="1703.23"
						x2="2746.43"
						y2="1731.88"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#1d27e1" />
						<stop offset="1" stopColor="#456eef" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-41"
						x1="2716.14"
						y1="988.6"
						x2="2716.14"
						y2="1171.94"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-42"
						x1="1137.74"
						y1="980.14"
						x2="1137.74"
						y2="1095.33"
						gradientTransform="translate(4071.23 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-43"
						x1="1029.05"
						y1="1040.49"
						x2="1029.05"
						y2="1173.46"
						gradientTransform="translate(4071.24 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-44"
						x1="920.37"
						y1="1119.93"
						x2="920.37"
						y2="1388.85"
						gradientTransform="translate(4071.23 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-45"
						x1="811.69"
						y1="1342.98"
						x2="811.69"
						y2="1405.83"
						gradientTransform="translate(4071.23 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-46"
						x1="703.01"
						y1="1377.3"
						x2="703.01"
						y2="1558.47"
						gradientTransform="translate(4071.24 2530) rotate(-180)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-47"
						x1="2824.82"
						y1="1035.11"
						x2="2824.82"
						y2="1257.82"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-48"
						x1="-560.58"
						y1="2242.89"
						x2="-560.58"
						y2="2281.48"
						gradientTransform="translate(3557.97 193.35) rotate(-90) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset=".17" stopColor="#c9d5f9" />
						<stop offset=".35" stopColor="#e1e7fb" />
						<stop offset=".53" stopColor="#f1f4fd" />
						<stop offset=".74" stopColor="#fbfcfe" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-49"
						x1="-560.58"
						y1="2164.35"
						x2="-560.58"
						y2="2202.94"
						gradientTransform="translate(3557.97 193.35) rotate(-90) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset=".17" stopColor="#c9d5f9" />
						<stop offset=".35" stopColor="#e1e7fb" />
						<stop offset=".53" stopColor="#f1f4fd" />
						<stop offset=".74" stopColor="#fbfcfe" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-50"
						x1="-560.58"
						y1="2085.8"
						x2="-560.58"
						y2="2124.4"
						gradientTransform="translate(3557.97 193.35) rotate(-90) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset="0" stopColor="#abbdf6" />
						<stop offset=".17" stopColor="#c9d5f9" />
						<stop offset=".35" stopColor="#e1e7fb" />
						<stop offset=".53" stopColor="#f1f4fd" />
						<stop offset=".74" stopColor="#fbfcfe" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
					<linearGradient
						id="linear-gradient-51"
						x1="2437.5"
						y1="778.8"
						x2="2437.5"
						y2="1056.16"
						gradientTransform="translate(0 2530) scale(1 -1)"
						gradientUnits="userSpaceOnUse"
					>
						<stop offset="0" stopColor="#0093a2" />
						<stop offset="1" stopColor="#49fbdf" />
					</linearGradient>
				</defs>

				<g id="Ai_in_Finance">
					<g id="Ai_in_Finance-2">
						<circle
							id="Circle_bg_2"
							className="cls-38"
							cx="1774.75"
							cy="1143.36"
							r="910.98"
						/>
						<circle
							id="Circle_bg_1"
							className="cls-35"
							cx="1774.75"
							cy="1143.36"
							r="630.28"
						/>

						<g id="Setting_ui">
							<g className="cls-28">
								<rect
									className="cls-23"
									x="2542.03"
									y="1990.25"
									width="788.38"
									height="499.33"
									rx="38.03"
									ry="38.03"
								/>
								<path
									className="cls-3"
									d="m3292.39,1992.91c19.54,0,35.37,15.84,35.37,35.37v423.27c0,19.54-15.84,35.37-35.37,35.37h-712.32c-19.54,0-35.37-15.84-35.37-35.37v-423.27c0-19.54,15.84-35.37,35.37-35.37h712.32m0-5.31h-712.32c-22.43,0-40.69,18.25-40.69,40.69v423.27c0,22.43,18.25,40.69,40.69,40.69h712.32c22.43,0,40.69-18.25,40.69-40.69v-423.27c0-22.43-18.25-40.69-40.69-40.69h0Z"
								/>
							</g>
							<rect
								className="cls-16"
								x="2619.81"
								y="2091.84"
								width="50.14"
								height="50.14"
							/>
							<path
								id="Gear_S"
								className="cls-4"
								d="m2921.43,2034.69c7.66,0,14.45,4.96,16.76,12.26h0l9.17,28.92c1.73,5.45,6.03,9.65,11.48,11.44,7.55,2.49,14.85,5.52,21.85,9.06,5.12,2.59,11.15,2.67,16.25.03h0l26.98-13.98c6.81-3.53,15.11-2.25,20.54,3.17h0l17.58,17.56c5.42,5.41,6.71,13.71,3.17,20.51h0l-14.04,27.03c-2.64,5.08-2.56,11.09.02,16.21,3.51,6.96,6.53,14.21,9,21.71,1.79,5.44,5.99,9.75,11.46,11.47h0l29.07,9.2c7.31,2.31,12.27,9.09,12.27,16.75h0v24.83c0,7.66-4.97,14.43-12.27,16.75h0l-29.2,9.24c-5.45,1.72-9.65,6.01-11.45,11.44-2.47,7.43-5.47,14.62-8.96,21.52-2.59,5.12-2.67,11.14-.03,16.23h0l14.12,27.2c3.53,6.79,2.25,15.1-3.17,20.51h0l-17.58,17.56c-5.42,5.41-13.73,6.7-20.54,3.17h0l-27.3-14.15c-5.09-2.63-11.11-2.56-16.23.01-6.88,3.46-14.04,6.44-21.44,8.88-5.43,1.79-9.73,5.99-11.47,11.44h0l-9.29,29.28c-2.32,7.3-9.1,12.26-16.76,12.26h-24.86c-7.66,0-14.45-4.96-16.76-12.26h0l-9.29-29.28c-1.73-5.45-6.03-9.65-11.47-11.44-7.4-2.45-14.56-5.42-21.44-8.88-5.12-2.57-11.14-2.65-16.23-.01h0l-27.3,14.15c-6.81,3.53-15.11,2.24-20.54-3.17h0l-17.58-17.56c-5.42-5.41-6.71-13.71-3.17-20.51h0l14.12-27.2c2.64-5.09,2.56-11.11-.03-16.23-3.49-6.9-6.49-14.09-8.96-21.52-1.8-5.42-6-9.71-11.45-11.44h0l-29.2-9.24c-7.31-2.31-12.27-9.09-12.27-16.75h0v-24.83c0-7.66,4.97-14.43,12.27-16.75h0l29.07-9.2c5.46-1.73,9.67-6.03,11.46-11.47,2.47-7.5,5.49-14.75,9-21.71,2.58-5.11,2.66-11.13.02-16.21h0l-14.04-27.04c-3.53-6.8-2.25-15.1,3.17-20.51h0l17.58-17.56c5.42-5.42,13.73-6.7,20.54-3.17h0l26.99,13.99c5.1,2.64,11.13,2.56,16.25-.03,7-3.54,14.29-6.58,21.84-9.06,5.44-1.79,9.74-5.99,11.47-11.44h0l9.17-28.92c2.32-7.3,9.1-12.26,16.76-12.26h24.89Zm-12.43,103.6c-55.38,0-100.27,44.84-100.27,100.15s44.89,100.15,100.27,100.15,100.27-44.84,100.27-100.15-44.89-100.15-100.27-100.15Z"
							/>
						</g>

						<g id="Fintech_app">
							<g className="cls-28">
								<rect
									className="cls-23"
									x="2.66"
									y="524.15"
									width="1092.33"
									height="1875.7"
									rx="83.75"
									ry="83.75"
								/>
								<path
									className="cls-3"
									d="m1011.23,526.8c44.79,0,81.1,36.31,81.1,81.1v1708.2c0,44.79-36.31,81.1-81.1,81.1H86.41c-44.79,0-81.1-36.31-81.1-81.1V607.9c0-44.79,36.31-81.1,81.1-81.1h924.82m0-5.31H86.41c-47.65,0-86.41,38.76-86.41,86.41v1708.2c0,47.65,38.76,86.41,86.41,86.41h924.82c47.65,0,86.41-38.76,86.41-86.41V607.9c0-47.65-38.76-86.41-86.41-86.41h0Z"
								/>
								<rect
									className="cls-23"
									x="5.31"
									y="526.8"
									width="1087.02"
									height="1870.39"
									rx="81.1"
									ry="81.1"
								/>
							</g>
							<rect
								className="cls-15"
								x="137.19"
								y="963.11"
								width="209.23"
								height="26.86"
							/>
							<rect
								className="cls-15"
								x="137.19"
								y="1644.98"
								width="209.23"
								height="26.86"
							/>
							<rect
								className="cls-15"
								x="380.42"
								y="1644.98"
								width="81.51"
								height="26.86"
							/>
							<rect
								className="cls-3"
								x="791.96"
								y="751.71"
								width="42.96"
								height="26.86"
							/>
							<rect
								className="cls-3"
								x="864.38"
								y="751.71"
								width="154.3"
								height="26.86"
							/>
							<rect
								className="cls-15"
								x="406.83"
								y="2217.04"
								width="209.23"
								height="26.86"
							/>
							<rect
								className="cls-15"
								x="654.68"
								y="2217.04"
								width="261.21"
								height="26.86"
							/>
							<rect
								className="cls-16"
								x="837.84"
								y="903.95"
								width="44.63"
								height="44.63"
							/>
							<g className="cls-28">
								<rect
									className="cls-3"
									x="5.31"
									y="670.29"
									width="1087.02"
									height="5.31"
								/>
							</g>
							<rect
								className="cls-50"
								x="241.8"
								y="1222.35"
								width="100.39"
								height="282.07"
							/>
							<rect
								className="cls-1"
								x="421.9"
								y="1279.73"
								width="100.39"
								height="224.7"
							/>
							<rect
								className="cls-49"
								x="601.99"
								y="1104.42"
								width="100.39"
								height="400"
							/>
							<rect
								className="cls-58"
								x="782.09"
								y="986.49"
								width="100.39"
								height="517.93"
							/>
							<g className="cls-28">
								<polygon
									className="cls-3"
									points="882.47 1507.08 109.57 1507.08 109.57 1104.65 114.88 1104.65 114.88 1501.77 882.47 1501.77 882.47 1507.08"
								/>
							</g>
							<circle
								className="cls-41"
								cx="44.99"
								cy="606.19"
								r="21.17"
								transform="translate(-561.73 643.41) rotate(-89.27)"
							/>
							<circle className="cls-14" cx="144.45" cy="606.19" r="21.17" />
							<circle
								className="cls-44"
								cx="243.91"
								cy="606.19"
								r="21.17"
								transform="translate(-378.05 806.51) rotate(-85.93)"
							/>
							<path
								className="cls-59"
								d="m441.51,1953.68c0,87.61-71.02,158.63-158.63,158.63s-158.63-71.02-158.63-158.63,71.02-158.63,158.63-158.63c18.15,0,35.59,3.05,51.83,8.66l-22.54,65.23c-9.18-3.18-19.03-4.9-29.29-4.9-49.51,0-89.65,40.14-89.65,89.65s40.14,89.65,89.65,89.65,89.65-40.14,89.65-89.65h68.98Z"
							/>
							<path
								className="cls-3"
								d="m441.51,1953.68h-68.98c0-39.25-25.23-72.61-60.35-84.74l22.54-65.23c62.15,21.49,106.8,80.51,106.8,149.97h-.01Z"
							/>
							<path
								className="cls-46"
								d="m707.82,1803.71l-22.54,65.23c-9.18-3.18-19.02-4.9-29.29-4.9-49.5,0-89.64,40.14-89.64,89.64s40.14,89.65,89.64,89.65v68.99c-87.6,0-158.63-71.03-158.63-158.64s71.03-158.63,158.63-158.63c18.15,0,35.59,3.05,51.84,8.66h-.01Z"
							/>
							<path
								className="cls-3"
								d="m814.61,1953.68h-68.98c0-39.25-25.23-72.61-60.35-84.74l22.54-65.23c62.15,21.49,106.8,80.51,106.8,149.97h-.01Z"
							/>
							<path
								className="cls-26"
								d="m814.61,1953.68c0,87.61-71.03,158.64-158.63,158.64v-68.99c49.51,0,89.64-40.14,89.64-89.65h68.99Z"
							/>
							<g className="cls-28">
								<polygon
									className="cls-3"
									points="346.42 2224.69 165.6 2224.69 165.6 2137.98 170.91 2137.98 170.91 2219.37 346.42 2219.37 346.42 2224.69"
								/>
							</g>
							<path
								className="cls-15"
								d="m563.08,576.45c2.09,0,4.21.01,6.35.03,2.14.02,4.25.06,6.35.1,2.09.04,4.1.15,6.02.33l-.33,4.45h-16.95c-1.53,0-2.64.34-3.34,1.01-.7.68-1.05,1.78-1.05,3.3v35.99h-5.76v-37.1c0-2.57.79-4.57,2.36-5.99s3.69-2.13,6.35-2.13h0Zm-7.59,19.69h23.49v4.65h-23.49v-4.65Z"
							/>
							<path
								className="cls-15"
								d="m595.54,576.51v45.15h-5.76v-45.15h5.76Z"
							/>
							<path
								className="cls-15"
								d="m641.66,576.51v42.86c0,1.53-.74,2.29-2.22,2.29h-5.63c-.65,0-1.18-.15-1.57-.46-.39-.3-.72-.76-.98-1.37l-15.25-32c-.39-.87-.85-1.85-1.37-2.94s-.92-2.09-1.18-3.01h-1.05c.09.96.15,1.94.2,2.94.04,1,.07,2.01.07,3.01v33.83h-5.76v-42.86c0-1.53.76-2.29,2.29-2.29h5.43c.65,0,1.18.15,1.57.46s.72.76.98,1.37l14.79,31.21c.48.92.99,1.95,1.54,3.11.54,1.16,1.06,2.3,1.54,3.44h1.11c-.04-1.18-.09-2.33-.13-3.47-.04-1.13-.07-2.27-.07-3.4v-32.72h5.69Z"
							/>
							<path
								className="cls-15"
								d="m683.8,576.51v5.1h-34.87v-5.1h34.87Zm-14.59,0v45.15h-5.76v-45.15h5.76Z"
							/>
							<path
								className="cls-15"
								d="m699.37,576.45h6.58c2.2,0,4.38.03,6.54.1s4.24.16,6.25.29l-.26,4.51h-18.12c-1.35,0-2.34.34-2.98,1.01-.63.68-.95,1.78-.95,3.3v26.83c0,1.53.32,2.64.95,3.34s1.62,1.05,2.98,1.05h18.12l.26,4.45c-2.01.13-4.09.22-6.25.26-2.16.04-4.34.08-6.54.1-2.2.02-4.4.03-6.58.03-2.66,0-4.77-.71-6.31-2.13-1.55-1.42-2.35-3.33-2.39-5.73v-29.57c.04-2.44.84-4.36,2.39-5.76s3.65-2.09,6.31-2.09h0Zm-7.52,19.04h24.08v4.65h-24.08v-4.65Z"
							/>
							<path
								className="cls-15"
								d="m743.34,575.73c1.92,0,3.57.04,4.94.13s2.64.23,3.79.43c1.16.2,2.34.45,3.57.75l-.59,4.38c-1.31-.13-2.52-.24-3.63-.33s-2.3-.15-3.57-.2c-1.27-.04-2.77-.07-4.51-.07-2.92,0-5.23.57-6.94,1.7-1.7,1.14-2.91,3.03-3.63,5.69-.72,2.66-1.08,6.28-1.08,10.86s.36,8.2,1.08,10.86c.72,2.66,1.93,4.56,3.63,5.69s4.01,1.7,6.94,1.7,5.14-.05,7.03-.16c1.9-.11,3.76-.29,5.59-.56l.59,4.32c-1.88.52-3.81.9-5.79 1.15-1.99.24-4.46.36-7.43.36-4.32,0-7.78-.75-10.37-2.26-2.6-1.5-4.47-3.96-5.63-7.36-1.16-3.4-1.73-7.98-1.73-13.74s.58-10.34,1.73-13.74c1.16-3.4,3.03-5.86,5.63-7.36,2.59-1.5,6.05-2.26,10.37-2.26v.02Z"
							/>
							<path
								className="cls-15"
								d="m770.37,576.51v45.15h-5.76v-45.15h5.76Zm21.53,18.52v4.97h-22.05v-4.97h22.05Zm5.04-18.52v45.15h-5.76v-45.15h5.76Z"
							/>
							<path
								className="cls-15"
								d="m831.28,621.66v4.25h-28.66v-4.25h28.66Z"
							/>
							<path
								className="cls-15"
								d="m867.66,576.51c.52,0,.98.14,1.37.43.39.28.65.67.79,1.15l14.53,43.58h-5.95l-11.71-37.03c-.17-.61-.36-1.23-.56-1.87-.2-.63-.38-1.23-.56-1.8h-1.83c-.17.57-.35,1.17-.52,1.8-.17.63-.37,1.25-.59,1.87l-11.71,37.03h-5.95l14.53-43.58c.13-.48.39-.86.79-1.15.39-.28.85-.43,1.37-.43h6.02-.02Zm8.38,26.04v4.97h-22.9v-4.97h22.9Z"
							/>
							<path
								className="cls-15"
								d="m906.2,575.92c3.62,0,6.49.42,8.6,1.24,2.12.83,3.63,2.26,4.55,4.29s1.37,4.9,1.37,8.6-.45,6.59-1.34,8.64-2.36,3.48-4.38,4.29c-2.03.81-4.74,1.21-8.15,1.21-1.83,0-3.59-.04-5.27-.13s-3.22-.21-4.61-.36c-1.4-.15-2.58-.32-3.57-.49-.98-.17-1.67-.33-2.06-.46l.2-3.53h14.59c2.18-.04,3.92-.32,5.2-.82,1.29-.5,2.2-1.42,2.75-2.75.54-1.33.82-3.19.82-5.59s-.27-4.32-.82-5.63-1.46-2.23-2.75-2.75-3.02-.79-5.2-.79c-3.58,0-6.66.02-9.26.07-2.6.04-4.35.11-5.27.2l-.92-4.65c1.66-.17,3.21-.3,4.65-.39s3.01-.14,4.71-.16c1.7-.02,3.75-.03,6.15-.03h.01Zm-9.75.59v45.15h-5.76v-45.15h5.76Z"
							/>
							<path
								className="cls-15"
								d="m944.8,575.92c3.62,0,6.49.42,8.6,1.24,2.12.83,3.63,2.26,4.55,4.29s1.37,4.9,1.37,8.6-.45,6.59-1.34,8.64-2.36,3.48-4.38,4.29c-2.03.81-4.74,1.21-8.15,1.21-1.83,0-3.59-.04-5.27-.13s-3.22-.21-4.61-.36c-1.4-.15-2.58-.32-3.57-.49-.98-.17-1.67-.33-2.06-.46l.2-3.53h14.59c2.18-.04,3.92-.32,5.2-.82,1.29-.5,2.2-1.42,2.75-2.75.54-1.33.82-3.19.82-5.59s-.27-4.32-.82-5.63-1.46-2.23-2.75-2.75-3.02-.79-5.2-.79c-3.58,0-6.66.02-9.26.07-2.6.04-4.35.11-5.27.2l-.92-4.65c1.66-.17,3.21-.3,4.65-.39s3.01-.14,4.71-.16c1.7-.02,3.75-.03,6.15-.03h.01Zm-9.75.59v45.15h-5.76v-45.15h5.76Z"
							/>
						</g>

						<g id="chat_ui">
							<g className="cls-28">
								<rect
									className="cls-23"
									x="1269.96"
									y="150.3"
									width="788.38"
									height="499.33"
									rx="38.03"
									ry="38.03"
								/>
								<path
									className="cls-3"
									d="m2020.31,152.96c19.54,0,35.37,15.84,35.37,35.37v423.27c0,19.54-15.84,35.37-35.37,35.37h-712.32c-19.54,0-35.37-15.84-35.37-35.37V188.33c0-19.54,15.84-35.37,35.37-35.37h712.32m0-5.31h-712.32c-22.43,0-40.69,18.25-40.69,40.69v423.27c0,22.43,18.25,40.69,40.69,40.69h712.32c22.43,0,40.69-18.25,40.69-40.69V188.33c0-22.43-18.25-40.69-40.69-40.69h0Z"
								/>
							</g>
							<rect
								className="cls-15"
								x="1347.74"
								y="407.58"
								width="285.55"
								height="30.18"
							/>
							<rect
								className="cls-15"
								x="1664.89"
								y="407.58"
								width="48.25"
								height="30.18"
							/>
							<rect
								className="cls-15"
								x="1746.23"
								y="407.58"
								width="173.33"
								height="30.18"
							/>
							<rect
								className="cls-15"
								x="1347.74"
								y="468.1"
								width="285.55"
								height="30.18"
							/>
							<rect
								className="cls-15"
								x="1683.98"
								y="468.1"
								width="274.32"
								height="30.18"
							/>
							<rect
								className="cls-15"
								x="1347.74"
								y="348.17"
								width="235.03"
								height="30.18"
							/>
							<rect
								className="cls-15"
								x="1626.15"
								y="348.17"
								width="293.41"
								height="30.18"
							/>
							<rect
								className="cls-16"
								x="1347.74"
								y="251.89"
								width="50.14"
								height="50.14"
							/>
							<rect
								className="cls-16"
								x="1440.19"
								y="251.89"
								width="50.14"
								height="50.14"
							/>
						</g>

						<g id="Coin">
							<g id="Coin-2">
								<circle
									className="cls-38"
									cx="1100.8"
									cy="1384.08"
									r="125.22"
								/>
								<circle
									className="cls-20"
									cx="1100.8"
									cy="1351.74"
									r="125.22"
								/>
								<circle className="cls-30" cx="1100.8" cy="1351.74" r="92.87" />
								<path
									className="cls-24"
									d="m1099.02,1407.41v-12.99c-7.46-.13-15.18-2.44-19.68-5.66l3.09-8.62c4.63,3.09,11.32,5.53,18.52,5.53,9.13,0,15.31-5.27,15.31-12.61s-5.02-11.45-14.54-15.31c-13.12-5.14-21.22-11.06-21.22-22.25s7.59-18.78,19.42-20.71v-12.99h7.98v12.48c7.72.26,12.99,2.32,16.72,4.5l-3.22,8.49c-2.7-1.54-7.98-4.37-16.21-4.37-9.9,0-13.63,5.92-13.63,11.06,0,6.69,4.76,10.03,15.95,14.66,13.25,5.4,19.94,12.09,19.94,23.54,0,10.16-7.07,19.68-20.32,21.87v13.38h-8.11Z"
								/>
							</g>
							<g id="Coin-3">
								<circle className="cls-38" cx="1092.33" cy="995.1" r="125.22" />
								<circle
									className="cls-63"
									cx="1092.33"
									cy="962.76"
									r="125.22"
								/>
								<circle className="cls-30" cx="1092.33" cy="962.76" r="92.87" />
								<path
									className="cls-24"
									d="m1090.55,1018.43v-12.99c-7.46-.13-15.18-2.44-19.68-5.66l3.09-8.62c4.63,3.09,11.32,5.53,18.52,5.53,9.13,0,15.31-5.27,15.31-12.61s-5.02-11.45-14.54-15.31c-13.12-5.15-21.22-11.06-21.22-22.25s7.59-18.78,19.42-20.71v-12.99h7.98v12.48c7.72.26,12.99,2.32,16.72,4.5l-3.22,8.49c-2.7-1.54-7.98-4.37-16.21-4.37-9.9,0-13.63,5.92-13.63,11.06,0,6.69,4.76,10.03,15.95,14.66,13.25,5.4,19.94,12.09,19.94,23.54,0,10.16-7.07,19.68-20.32,21.87v13.38h-8.11Z"
								/>
							</g>
							<g id="Coin-4">
								<circle
									className="cls-38"
									cx="2055.69"
									cy="170.45"
									r="135.46"
								/>
								<circle
									className="cls-64"
									cx="2055.69"
									cy="135.46"
									r="135.46"
								/>
								<circle
									className="cls-27"
									cx="2055.69"
									cy="135.46"
									r="100.47"
								/>
								<path
									className="cls-24"
									d="m2053.76,195.69v-14.06c-8.07-.14-16.42-2.64-21.29-6.12l3.34-9.32c5.01,3.34,12.25,5.98,20.04,5.98,9.88,0,16.56-5.71,16.56-13.64s-5.43-12.39-15.72-16.56c-14.2-5.57-22.96-11.97-22.96-24.07s8.21-20.32,21.01-22.4v-14.06h8.63v13.5c8.35.28,14.05,2.5,18.09,4.87l-3.48,9.18c-2.92-1.67-8.63-4.73-17.53-4.73-10.72,0-14.75,6.4-14.75,11.97,0,7.24,5.15,10.85,17.26,15.86,14.33,5.84,21.57,13.08,21.57,25.47,0,10.99-7.65,21.29-21.99,23.66v14.47h-8.78Z"
								/>
							</g>
							<g id="Coin-5">
								<circle
									className="cls-38"
									cx="3360.3"
									cy="2081.45"
									r="179.37"
								/>
								<circle
									className="cls-11"
									cx="3360.3"
									cy="2035.12"
									r="179.37"
								/>
								<circle
									className="cls-29"
									cx="3360.3"
									cy="2035.12"
									r="133.04"
								/>
								<path
									className="cls-24"
									d="m3357.75,2114.87v-18.61c-10.69-.18-21.74-3.5-28.19-8.11l4.42-12.35c6.63,4.42,16.22,7.92,26.53,7.92,13.08,0,21.93-7.55,21.93-18.06s-7.19-16.4-20.82-21.93c-18.79-7.37-30.4-15.85-30.4-31.88s10.87-26.9,27.82-29.67v-18.61h11.42v17.87c11.06.37,18.61,3.32,23.96,6.45l-4.61,12.16c-3.87-2.21-11.42-6.27-23.22-6.27-14.19,0-19.53,8.48-19.53,15.85,0,9.58,6.82,14.37,22.85,21.01,18.98,7.74,28.56,17.32,28.56,33.72,0,14.56-10.13,28.19-29.11,31.33v19.16h-11.61v.02Z"
								/>
							</g>
						</g>

						<g id="Security_ui">
							<g className="cls-28">
								<path
									className="cls-23"
									d="m2451.52,144.89h834.73c44.2,0,80.08,35.88,80.08,80.08v246.13c0,44.2-35.88,80.08-80.08,80.08h-834.73c-44.2,0-80.08-35.88-80.08-80.08v-246.13c0-44.2,35.88-80.08,80.08-80.08h0Z"
								/>
								<path
									className="cls-3"
									d="m3286.25,147.54c42.76,0,77.43,34.67,77.43,77.43v246.13c0,42.76-34.67,77.43-77.43,77.43h-834.73c-42.76,0-77.43-34.67-77.43-77.43v-246.13c0-42.76,34.67-77.43,77.43-77.43h834.73m0-5.31h-834.73c-45.62,0-82.74,37.12-82.74,82.74v246.13c0,45.62,37.12,82.74,82.74,82.74h834.73c45.62,0,82.74-37.12,82.74-82.74v-246.13c0-45.62-37.12-82.74-82.74-82.74h0Z"
								/>
							</g>
							<path
								className="cls-35"
								d="m2604.45,402.35l-8.9-32.77-1.36-4.94c6.12-3.23,10.3-9.65,10.3-17.06,0-10.64-8.63-19.27-19.27-19.27s-19.27,8.63-19.27,19.27c0,7.4,4.18,13.83,10.3,17.06l-1.36,4.94-7.52,27.78-1.67,6.05c1.09,1.88,3.12,3.19,5.53,3.19h28c2.41,0,4.44-1.31,5.53-3.19l-.29-1.05h-.02Z"
							/>
							<g className="cls-28">
								<path
									className="cls-3"
									d="m2653.04,444.57h-133.36c-12.84,0-23.29-10.45-23.29-23.29v-169.56c0-21.88,17.8-39.68,39.68-39.68h100.59c21.88,0,39.68,17.8,39.68,39.68v15.16h-5.31v-15.16c0-18.95-15.42-34.37-34.37-34.37h-100.59c-18.95,0-34.37,15.42-34.37,34.37v46.15h151.34c12.84,0,23.29,10.45,23.29,23.29v100.11c0,12.84-10.45,23.29-23.29,23.29h0Zm-151.34-141.38v118.09c0,9.92,8.07,17.98,17.98,17.98h133.36c9.92,0,17.98-8.07,17.98-17.98v-100.11c0-9.92-8.07-17.98-17.98-17.98h-151.34Z"
								/>
							</g>
							<g className="cls-28">
								<path
									className="cls-22"
									d="m2800.01,405.76c-27.32,0-49.55-22.23-49.55-49.55s22.23-49.55,49.55-49.55h412.8c27.32,0,49.55,22.23,49.55,49.55s-22.23,49.55-49.55,49.55h-412.8Z"
								/>
								<path
									className="cls-3"
									d="m3212.81,309.15c25.99,0,47.06,21.07,47.06,47.06h0c0,25.99-21.07,47.06-47.06,47.06h-412.8c-25.99,0-47.06-21.07-47.06-47.06h0c0-25.99,21.07-47.06,47.06-47.06h412.8m0-4.98h-412.8c-28.69,0-52.04,23.34-52.04,52.04s23.34,52.04,52.04,52.04h412.8c28.69,0,52.04-23.34,52.04-52.04s-23.34-52.04-52.04-52.04h0Z"
								/>
							</g>
							<circle className="cls-3" cx="2832.45" cy="356.25" r="19.78" />
							<circle className="cls-3" cx="2904.88" cy="356.25" r="19.78" />
							<circle className="cls-3" cx="2977.31" cy="356.25" r="19.78" />
							<circle className="cls-3" cx="3049.74" cy="356.25" r="19.78" />
							<circle className="cls-3" cx="3122.17" cy="356.25" r="19.78" />
							<circle className="cls-3" cx="3194.59" cy="356.25" r="19.78" />
						</g>

						<g id="Robot">
							<ellipse
								id="Shadow"
								className="cls-35"
								cx="1779.52"
								cy="2478.27"
								rx="226.73"
								ry="44.53"
							/>
							<g id="R_Hand">
								<path
									className="cls-7"
									d="m2207.73,2018.87c-3.43.69-6.86,1.23-10.31,1.61,54.95,141.44,110.85,179.87,110.85,179.87,0,0,67.86,49.18,27.89-222.42-2.64-17.95-5.68-35.26-9.04-51.93-5.94,8.58-12.66,17.54-20.13,26.39-19.62,23.28-40.33,40.94-61.56,52.49-12.42,6.76-25.02,11.43-37.71,13.99h.01Z"
								/>
								<path
									className="cls-33"
									d="m2178.35,1966.78c4.1,12.62,8.24,24.61,12.4,36,34.87-2.16,69.09-22.87,102.05-61.86,11.5-13.6,21.21-27.63,28.92-39.99-38.54-167.85-109.45-266.25-140.14-302.73-6.58-7.81-19.21-5.24-22.19,4.53-14.72,48.33-41.36,178.19,18.96,364.06h0Z"
								/>
								<path
									className="cls-5"
									d="m2190.75,2002.78c2.22,6.07,4.45,11.97,6.67,17.7,3.44-.38,6.88-.92,10.31-1.61,12.69-2.56,25.29-7.23,37.71-13.99,21.23-11.55,41.94-29.21,61.56-52.49,7.46-8.85,14.19-17.81,20.13-26.39-1.71-8.52-3.52-16.88-5.4-25.07-7.72,12.36-17.43,26.39-28.92,39.99-32.96,38.99-67.17,59.7-102.05,61.86h-.01Z"
								/>
							</g>
							<g id="L_Hand">
								<path
									className="cls-8"
									d="m1363,2018.87c3.43.69,6.86,1.23,10.31,1.61-54.95,141.44-110.85,179.87-110.85,179.87,0,0-67.86,49.18-27.89-222.42,2.64-17.95,5.68-35.26,9.04-51.93,5.94,8.58,12.66,17.54,20.13,26.39,19.62,23.28,40.33,40.94,61.56,52.49,12.42,6.76,25.02,11.43,37.71,13.99h-.01Z"
								/>
								<path
									className="cls-57"
									d="m1392.38,1966.78c-4.1,12.62-8.24,24.61-12.4,36-34.87-2.16-69.09-22.87-102.05-61.86-11.5-13.6-21.21-27.63-28.92-39.99,38.54-167.85,109.45-266.25,140.14-302.73,6.58-7.81,19.21-5.24,22.19,4.53,14.72,48.33,41.36,178.19-18.96,364.06h0Z"
								/>
								<path
									className="cls-13"
									d="m1379.98,2002.78c-2.22,6.07-4.45,11.97-6.67,17.7-3.44-.38-6.88-.92-10.31-1.61-12.69-2.56-25.29-7.23-37.71-13.99-21.23-11.55-41.94-29.21-61.56-52.49-7.46-8.85-14.19-17.81-20.13-26.39,1.71-8.52,3.52-16.88,5.4-25.07,7.72,12.36,17.43,26.39,28.92,39.99,32.96,38.99,67.17,59.7,102.05,61.86h.01Z"
								/>
							</g>
							<g id="Body">
								<path
									className="cls-39"
									d="m1785.37,1721.84c168.4,0,323.91-21.02,418.26-56.37-.52-1-1.07-1.98-1.65-2.96l-37.52-49.02-50.61-60.26-6.76-8.06c-31.25-21.78-163.42-38.11-321.72-38.11s-290.47,16.33-321.72,38.11l-6.76,8.06-50.61,60.26-37.52,49.02c-.57.98-1.13,1.96-1.65,2.96,94.35,35.36,249.86,56.37,418.26,56.37h0Z"
								/>
								<path
									className="cls-47"
									d="m1358.12,1724.25c25.36,134.25,137.99,626.01,427.25,626.01s401.89-491.76,427.25-626.01c2.46-13.06,1.98-26.38-1.29-39.05-96.64,36.27-255.04,57.82-425.95,57.82s-329.31-21.55-425.95-57.82c-3.28,12.67-3.76,26-1.29,39.05h-.02Z"
								/>
								<path
									className="cls-36"
									d="m1488.51,1563.25c24.39,20.73,148.02,36.49,296.86,36.49s272.46-15.76,296.86-36.49c-24.39-20.73-148.02-36.49-296.86-36.49s-272.46,15.76-296.86,36.49Z"
								/>
								<path
									className="cls-56"
									d="m1359.41,1685.2c96.64,36.27,255.04,57.82,425.95,57.82s329.31-21.55,425.95-57.82c-1.76-6.81-4.33-13.45-7.69-19.73-94.35,35.36-249.86,56.37-418.26,56.37s-323.91-21.02-418.26-56.37c-3.36,6.28-5.93,12.92-7.69,19.73h0Z"
								/>
								<circle className="cls-45" cx="1609" cy="1862.54" r="46.61" />
								<path
									className="cls-40"
									d="m1645.18,1862.54c0,19.98-16.2,36.18-36.18,36.18s-36.18-16.2-36.18-36.18,16.2-36.18,36.18-36.18,36.18,16.2,36.18,36.18Z"
								/>
								<path
									className="cls-65"
									d="m1815.83,1926.06c30.36,0,55.07-24.7,55.07-55.07s-24.7-55.07-55.07-55.07h-63.01c-30.37,0-55.07,24.7-55.07,55.07s24.7,55.07,55.07,55.07h63.01Z"
								/>
								<rect
									className="cls-51"
									x="1708.18"
									y="1826.36"
									width="152.28"
									height="89.27"
									rx="44.63"
									ry="44.63"
								/>
								<circle
									className="cls-10"
									cx="1959.64"
									cy="1862.54"
									r="46.61"
								/>
								<circle
									className="cls-54"
									cx="1959.64"
									cy="1862.54"
									r="36.18"
								/>
							</g>
							<g id="Head">
								<rect
									className="cls-55"
									x="2109.64"
									y="1046.42"
									width="152.28"
									height="199.89"
									rx="66.79"
									ry="66.79"
								/>
								<rect
									className="cls-34"
									x="1308.81"
									y="1043.41"
									width="152.28"
									height="199.89"
									rx="66.79"
									ry="66.79"
								/>
								<path
									className="cls-19"
									d="m1703.9,809.4h162.94c185.77,0,336.6,150.83,336.6,336.6h0c0,185.78-150.83,336.6-336.6,336.6h-162.94c-185.77,0-336.6-150.83-336.6-336.6h0c0-185.78,150.83-336.6,336.6-336.6Z"
								/>
								<path
									className="cls-52"
									d="m1498.6,1164.58c0-4.1.11-8.18.33-12.23,6.41,117.33,104.37,211.32,223.22,211.32h126.42c61.48,0,117.37-25.15,157.88-65.67,37.82-37.82,62.25-89.02,65.34-145.65.22,4.05.33,8.13.33,12.23,0,61.48-25.15,117.36-65.67,157.88-40.51,40.52-96.4,65.67-157.88,65.67h-126.42c-122.95,0-223.55-100.6-223.55-223.55h0Z"
								/>
								<path
									className="cls-43"
									d="m1498.94,1134.14c6.41-117.33,104.37-211.32,223.22-211.32h126.42c61.48,0,117.37,25.15,157.88,65.67,37.82,37.82,62.25,89.02,65.34,145.65.22,4.05.33,8.13.33,12.23,0,122.95-100.6,223.55-223.55,223.55h-126.42c-61.48,0-117.37-25.15-157.88-65.67-40.52-40.52-65.67-96.4-65.67-157.88,0-4.1.11-8.18.33-12.23Z"
								/>
								<path
									className="cls-38"
									d="m1498.6,1121.91c0,4.1.11,8.18.33,12.23,6.41-117.33,104.37-211.32,223.22-211.32h126.42c61.48,0,117.37,25.15,157.88,65.67,37.82,37.82,62.25,89.02,65.34,145.65.22-4.05.33-8.13.33-12.23,0-61.48-25.15-117.36-65.67-157.88-40.51-40.52-96.4-65.67-157.88-65.67h-126.42c-122.95,0-223.55,100.6-223.55,223.55Z"
								/>
								<ellipse
									className="cls-17"
									cx="1891.66"
									cy="1100.84"
									rx="36.18"
									ry="57.43"
								/>
								<ellipse
									className="cls-12"
									cx="1667.38"
									cy="1100.84"
									rx="36.18"
									ry="57.43"
								/>
								<path
									className="cls-32"
									d="m1710.53,1206.94c-4.67,0-8.37,4.04-7.85,8.68,4.32,38.62,37.07,68.64,76.84,68.64s72.52-30.02,76.84-68.64c.52-4.64-3.18-8.68-7.85-8.68h-137.98Z"
								/>
							</g>
						</g>

						<g id="Tech_object">
							<rect
								className="cls-15"
								x="3395.57"
								y="2401.15"
								width="82.11"
								height="82.11"
								rx="7.78"
								ry="7.78"
							/>
							<rect
								className="cls-15"
								x="24.92"
								y="222.82"
								width="82.11"
								height="82.11"
								rx="7.78"
								ry="7.78"
							/>
							<rect
								className="cls-15"
								x="958.4"
								y="234.46"
								width="82.11"
								height="82.11"
								rx="7.78"
								ry="7.78"
							/>
							<g className="cls-28">
								<polygon
									className="cls-3"
									points="1072.72 409.01 536.63 409.01 394.15 266.53 131.89 266.53 131.89 261.22 396.36 261.22 538.83 403.7 1072.72 403.7 1072.72 409.01"
								/>
							</g>
							<g className="cls-28">
								<rect
									className="cls-3"
									x="561.36"
									y="272.86"
									width="345.62"
									height="5.31"
								/>
							</g>
							<rect
								className="cls-15"
								x="958.4"
								y="2445.89"
								width="82.11"
								height="82.11"
								rx="7.78"
								ry="7.78"
							/>
							<g className="cls-28">
								<rect
									className="cls-3"
									x="92.27"
									y="2484.29"
									width="345.62"
									height="5.31"
								/>
							</g>
							<rect
								className="cls-15"
								x="3483.31"
								y="165"
								width="82.11"
								height="82.11"
								rx="7.78"
								ry="7.78"
							/>
							<g className="cls-28">
								<rect
									className="cls-3"
									x="3521.71"
									y="328.31"
									width="5.31"
									height="147.74"
								/>
							</g>
							<g className="cls-28">
								<polygon
									className="cls-3"
									points="3436.62 1925.05 2976.51 1925.05 2834.03 1782.57 2571.77 1782.57 2571.77 1777.26 2836.23 1777.26 2837.01 1778.04 2978.71 1919.74 3436.62 1919.74 3436.62 1925.05"
								/>
							</g>
						</g>

						<g id="Machine_learning">
							<g className="cls-28">
								<rect
									className="cls-23"
									x="2437.94"
									y="729.13"
									width="1092.33"
									height="982.93"
									rx="61.29"
									ry="61.29"
								/>
								<path
									className="cls-3"
									d="m3468.98,731.79c32.38,0,58.63,26.25,58.63,58.63v860.36c0,32.38-26.25,58.63-58.63,58.63h-969.76c-32.38,0-58.63-26.25-58.63-58.63v-860.36c0-32.38,26.25-58.63,58.63-58.63h969.76m0-5.31h-969.76c-35.26,0-63.94,28.68-63.94,63.94v860.36c0,35.26,28.68,63.94,63.94,63.94h969.76c35.26,0,63.94-28.68,63.94-63.94v-860.36c0-35.26-28.68-63.94-63.94-63.94h0Z"
								/>
								<rect
									className="cls-23"
									x="2440.59"
									y="731.79"
									width="1087.02"
									height="977.62"
									rx="58.63"
									ry="58.63"
								/>
							</g>
							<circle className="cls-53" cx="2547.51" cy="811.17" r="21.17" />
							<circle className="cls-25" cx="2646.97" cy="811.17" r="21.17" />
							<circle className="cls-9" cx="2746.43" cy="811.17" r="21.17" />
							<g className="cls-28">
								<rect
									className="cls-3"
									x="2711.77"
									y="1270.25"
									width="8.72"
									height="293.9"
								/>
							</g>
							<rect
								className="cls-37"
								x="2687.36"
								y="1342.95"
								width="57.55"
								height="191.61"
							/>
							<g className="cls-28">
								<rect
									className="cls-3"
									x="2929.14"
									y="1379.5"
									width="8.72"
									height="184.65"
								/>
							</g>
							<rect
								className="cls-48"
								x="2904.72"
								y="1425.18"
								width="57.55"
								height="120.38"
							/>
							<g className="cls-28">
								<rect
									className="cls-3"
									x="3037.82"
									y="1299.9"
									width="8.72"
									height="184.65"
								/>
							</g>
							<rect
								className="cls-6"
								x="3013.41"
								y="1345.58"
								width="57.55"
								height="138.97"
							/>
							<g className="cls-28">
								<rect
									className="cls-3"
									x="3146.5"
									y="1063.48"
									width="8.72"
									height="376.19"
								/>
							</g>
							<rect
								className="cls-60"
								x="3122.09"
								y="1118.99"
								width="57.55"
								height="281.05"
							/>
							<g className="cls-28">
								<rect
									className="cls-3"
									x="3255.19"
									y="1118.99"
									width="8.72"
									height="132.59"
								/>
							</g>
							<rect
								className="cls-42"
								x="3230.77"
								y="1118.99"
								width="57.55"
								height="65.68"
							/>
							<g className="cls-28">
								<rect
									className="cls-3"
									x="3363.87"
									y="1047.2"
									width="8.72"
									height="138.08"
								/>
							</g>
							<rect
								className="cls-62"
								x="3339.46"
								y="956.6"
								width="57.55"
								height="189.34"
							/>
							<g className="cls-28">
								<rect
									className="cls-3"
									x="2820.45"
									y="1222.27"
									width="8.72"
									height="293.9"
								/>
							</g>
							<rect
								className="cls-61"
								x="2796.04"
								y="1253.82"
								width="57.55"
								height="232.76"
							/>
							<rect
								className="cls-16"
								x="3377.46"
								y="1568.33"
								width="44.63"
								height="44.63"
							/>
							<rect
								className="cls-15"
								x="2521.18"
								y="993.51"
								width="209.23"
								height="26.86"
							/>
							<rect
								className="cls-15"
								x="2521.18"
								y="1066.46"
								width="115.3"
								height="26.86"
							/>
							<path
								className="cls-15"
								d="m2894.36,782.22c1.57,0,2.36.81,2.36,2.42l1.9,42.73h-5.76l-1.64-40.37h-1.37l-10.08,33.3c-.35,1.31-1.18,1.96-2.49,1.96h-5.17c-1.35,0-2.22-.65-2.62-1.96l-10.08-33.3h-1.31l-1.57,40.37h-5.76l1.77-42.73c.09-1.61.89-2.42,2.42-2.42h6.54c1.22,0,2.03.65,2.42,1.96l8.44,27.55c.35,1,.64,2.01.88,3.01s.51,2.03.82,3.08h1.18c.3-1.05.59-2.07.85-3.08.26-1,.54-2.05.85-3.14l8.44-27.42c.35-1.31,1.18-1.96,2.49-1.96h6.49Z"
							/>
							<path
								className="cls-15"
								d="m2926.75,782.22c.52,0,.98.14,1.37.43.39.28.65.67.79,1.15l14.53,43.58h-5.95l-11.71-37.03c-.17-.61-.36-1.23-.56-1.87-.2-.63-.38-1.23-.56-1.8h-1.83c-.17.57-.35,1.17-.52,1.8s-.37,1.25-.59,1.87l-11.71,37.03h-5.95l14.53-43.58c.13-.48.39-.86.79-1.15.39-.28.85-.43,1.37-.43h6.02-.02Zm8.38,26.04v4.97h-22.9v-4.97h22.9Z"
							/>
							<path
								className="cls-15"
								d="m2965.55,781.43c1.92,0,3.57.04,4.94.13,1.37.09,2.64.23,3.79.43,1.16.2,2.34.45,3.57.75l-.59,4.38c-1.35-.13-2.71-.24-4.09-.33-1.37-.09-2.69-.14-3.96-.16-1.27-.02-2.46-.03-3.6-.03-2.44,0-4.5.23-6.18.69s-3.02,1.34-4.02,2.65-1.73,3.19-2.19,5.63-.69,5.63-.69,9.55c0,4.45.3,7.99.92,10.63.61,2.64,1.64,4.55,3.08,5.73s3.36,1.77,5.76,1.77c1.66,0,3.17-.24,4.55-.72,1.37-.48,2.66-1.1,3.86-1.86,1.2-.76,2.37-1.56,3.5-2.39l.79,3.53c-.79.92-1.86,1.88-3.24,2.88-1.37,1-2.98,1.85-4.81,2.55s-3.9,1.05-6.22,1.05c-3.36,0-6.1-.84-8.21-2.52-2.12-1.68-3.65-4.25-4.61-7.72-.96-3.47-1.44-7.91-1.44-13.31,0-5.98.6-10.65,1.8-14.04,1.2-3.38,3.18-5.77,5.95-7.16,2.77-1.4,6.47-2.09,11.09-2.09l-.02-.03Zm13.74,19.89v26.11h-4.19l-.92-6.67-.52-1.31v-18.12h5.63Z"
							/>
							<g className="cls-28">
								<rect
									className="cls-3"
									x="2440.59"
									y="875.27"
									width="1087.02"
									height="5.31"
								/>
							</g>
						</g>

						<g id="_...">
							<circle className="cls-18" cx="1295.79" cy="753.93" r="22.14" />
							<circle className="cls-31" cx="1374.33" cy="753.93" r="22.14" />
							<circle className="cls-21" cx="1452.87" cy="753.93" r="22.14" />
						</g>

						<g id="shield">
							<g className="cls-28">
								<path
									className="cls-23"
									d="m2431.97,1766.61c-.96-.34-1.9-.69-2.85-1.05-38.5-14.38-71.25-39.99-94.68-74.05-23.33-33.91-35.66-73.64-35.66-114.87v-82.73l19.67,4.05c6.13,1.26,12.45,1.9,18.79,1.9h0c48.85,0,88.5-37.44,88.89-37.81l11.38-10.9,11.35,10.93c.37.35,40.01,37.79,88.86,37.79,6.35,0,12.67-.64,18.8-1.9l19.67-4.05v82.73c0,41.24-12.33,80.96-35.66,114.87-23.43,34.06-56.17,59.67-94.71,74.06-.91.34-1.86.69-2.82,1.03l-5.53,1.98-5.53-1.98h.03Z"
								/>
							</g>
							<path
								className="cls-2"
								d="m2437.5,1473.84s-55.69,53.87-122.34,40.15v62.65c0,77.1,47.49,146.62,119.72,173.6.87.33,1.74.65,2.62.96.88-.32,1.75-.64,2.62-.96,72.24-26.98,119.72-96.49,119.72-173.6v-62.65c-66.65,13.72-122.34-40.15-122.34-40.15-1.63,0-3.16-.75-4.16-2.04l-36.42-47.16c-1.77-2.3-1.35-5.59.95-7.37,2.3-1.77,5.6-1.35,7.37.95l32.1,41.56,65.93-92.3c1.69-2.36,4.97-2.91,7.33-1.22,2.36,1.69,2.91,4.97,1.22,7.33l-70.04,98.06c-.97,1.35-2.51,2.17-4.18,2.2h-.1Z"
							/>
						</g>
					</g>
				</g>
			</svg>
		</div>
	);
};

export default KlugsysSVG;
