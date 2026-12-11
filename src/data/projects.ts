import standardCad from '../assets/standardCad.png';
import standardSuspension from '../assets/standardSuspension.png';
import standardReal from '../assets/standardReal.jpeg';
import quizAppQuestion from '../assets/quizAppQuestion.png';
import quizAppLibrary from '../assets/quizAppLibrary.png';
import quizAppReview from '../assets/quizAppReview.png';
import gearboxPrinted from '../assets/gearboxPrinted.jpg';
import gearboxExplodedRender from '../assets/gearboxExplodedRender.png';
import gearboxDrivetrainRender from '../assets/gearboxDrivetrainRender.png';
import gearboxTopRender from '../assets/gearboxTopRender.png';
import gearboxDrawing from '../assets/gearboxDrawing.png';
import gearboxSection from '../assets/gearboxSection.jpg';
import gearboxSplitHousing from '../assets/gearboxSplitHousing.png';

export type ProjectLink = {
    label: string;
    href: string;
};

export type ProjectFigure = {
    src: string;
    caption: string;
};

export type ProjectSection = {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    figures?: ProjectFigure[];
};

export type Project = {
    /** Used in the URL: /projects/<slug> */
    slug: string;
    title: string;
    /** Short line under the title on the detail page, e.g. course, team, date. */
    meta?: string;
    /** The short write-up shown in the Projects section on the home page. */
    summary: string;
    /** One to four images for the summary card. */
    images: string[];
    links?: ProjectLink[];
    /** The longer write-up. Projects without one show only the summary. */
    details?: {
        facts?: { label: string; value: string }[];
        sections: ProjectSection[];
    };
};

export const projects: Project[] = [
    {
        slug: 'gearbox',
        title: 'Two-Stage Gearbox',
        meta: 'MMET 463 final design project · Team of three · Fall 2026',
        summary:
            'Designed a two-stage bevel and helical gearbox on a team of three that connects a 2.5 hp engine to an air compressor, reducing 3,800 rpm to 1,506 rpm through perpendicular, offset shafts. Modeled every part in CAD and 3D-printed a full-scale working prototype.',
        images: [gearboxPrinted, gearboxDrivetrainRender, gearboxExplodedRender],
        details: {
            facts: [
                { label: 'Input', value: '2.5 hp at 3,800 rpm' },
                { label: 'Output', value: '1,506 rpm (target 1,500)' },
                { label: 'Overall ratio', value: '2.523 : 1' },
                { label: 'Design life', value: '20,800 hours (10 years)' },
                { label: 'Housing', value: '5.66 × 7.78 × 5.94 in' },
                { label: 'Estimated cost', value: '$3,519 for one unit' },
            ],
            sections: [
                {
                    heading: 'The problem',
                    paragraphs: [
                        'The project called for a gearbox between a 2.5 hp gasoline engine governed at 3,800 rpm and a reciprocating air compressor that needs at least 1.6 hp at 1,500 rpm. The input and output shafts had to be perpendicular and offset by no more than 8.5 inches, and the box had to last 10 years running one 8-hour shift a day.',
                        'The hard part is the load. The compressor\'s torque swings from −175 to +585 lb·in every revolution, so every gear, shaft and bearing had to be sized for a shock load and a reversing torque rather than a steady 2.5 hp. At 1,500 rpm that 585 lb·in peak is equivalent to 13.9 hp, more than five times the engine\'s rating.',
                    ],
                },
                {
                    heading: 'My role',
                    bullets: [
                        'Modeled every part and the full assembly in CAD: the gears, shafts, bearings, keys, seals, coupling, housing and caps.',
                        'Produced the assembly drawing, exploded view and detailed shaft drawings.',
                        'Worked with Alan Martinez and Colton Towry on the gear, shaft, bearing, clutch and coupling calculations.',
                        'Adapted the CAD model for 3D printing and printed the entire working prototype.',
                    ],
                    figures: [
                        {
                            src: gearboxExplodedRender,
                            caption: 'Exploded view of the CAD assembly: three shafts, four gears, six bearings, the clutch, the coupling and the housing.',
                        },
                        {
                            src: gearboxDrawing,
                            caption: 'Gearbox assembly drawing with overall dimensions.',
                        },
                    ],
                },
                {
                    heading: 'Gear train',
                    paragraphs: [
                        'The first stage is a 24-tooth straight bevel pinion driving a 36-tooth bevel gear, which turns the drive 90 degrees. The second stage is a 22-tooth helical pinion driving a 37-tooth helical gear with a 25° helix angle. Together they give a 2.523 : 1 reduction and an output speed of 1,506.3 rpm, 0.42% above the target, with the input and output shafts offset by 2.713 inches.',
                        'We rated every gear for tooth-root bending and surface contact (pitting) at the 13.9 hp shock load. Bending of the 36-tooth bevel gear governs the first stage, and pitting of the helical pinion governs the second, which has a calculated capacity of 19.0 hp. All four gears are SAE 4140 steel.',
                    ],
                    figures: [
                        {
                            src: gearboxDrivetrainRender,
                            caption: 'The drivetrain with the housing hidden: clutch on the input, bevel stage turning the drive 90°, then the helical stage to the output coupling.',
                        },
                        {
                            src: gearboxTopRender,
                            caption: 'Top view showing the bevel pinion meshing with the bevel gear and the helical pair on the parallel shafts.',
                        },
                    ],
                },
                {
                    heading: 'Shafts, bearings and seals',
                    paragraphs: [
                        'We used the gear forces to find the bearing reactions and shaft loads, then checked all three 4140 steel shafts for combined bending and torsion under cyclic, reversing load. The lowest design factor is 2.81, at the gear-side shoulder of the output shaft, against a target of 2.5.',
                        'Six deep-groove ball bearings support the shafts. In the most conservative case, where each gear\'s thrust goes only into its nearest bearing, the shortest bearing life is about 24,100 hours, which still exceeds the 20,800-hour requirement. A spring-applied single-plate clutch sits on the input, a Lovejoy L110 jaw coupling rated for 790 lb·in connects the output to the compressor, and the gears run in a splash-lubricated oil bath.',
                    ],
                    figures: [
                        {
                            src: gearboxSection,
                            caption: 'Section view of the output shaft: helical gear, spacer, bearing and lip seal.',
                        },
                    ],
                },
                {
                    heading: 'Cost estimate',
                    paragraphs: [
                        'We priced one complete gearbox at $3,518.69. Standard parts like the bearings, keys, seals, fasteners and coupling came from McMaster-Carr. For the custom gears, shafts, housing and caps, we uploaded the CAD models to Xometry for instant machining quotes.',
                        'Custom machining makes up about 90% of the cost, and the machined aluminum housing alone is $607.79. Most of that is one-time setup, so a production run would cut the cost per gearbox a lot, and a cast housing would remove most of the housing\'s machining.',
                    ],
                },
                {
                    heading: 'Problems we caught',
                    paragraphs: [
                        'Before calling the design done, we reviewed it for issues that would show up in a real build:',
                    ],
                    bullets: [
                        'The bevel gears\' HB 461 hardness is above the HB 400 limit for through-hardened gears and would be very hard to cut. Switching to 4140 OQT 900 (HB 388) still passes both bending and pitting checks.',
                        'The shafts are about HRC 21, below the HRC 30 a lip seal needs to run on, so the seals would wear grooves and leak. The fix is to induction harden the seal band or press on hardened wear sleeves.',
                        'The aluminum housing expands about twice as much as the steel bearings. At 160 °F a bearing pocket grows about 0.0011 in more than the bearing, so the pockets need a tighter fit or steel liners.',
                        'The housing had no way to add, drain or check oil. We would add a fill plug, a breather, a drain plug and a sight glass.',
                    ],
                },
                {
                    heading: 'Building the prototype',
                    paragraphs: [
                        'I printed the whole gearbox at full scale in PLA on a Bambu Lab X1C. Parts that fit together on a machined gearbox will not fit when printed, so I modified the model first: I offset mating bores and shafts, enlarged the keyways and retaining-ring grooves, and inset the gear tooth faces so the gears would turn freely. The bearings were printed as single solid parts with enlarged bores so the shafts could spin in them.',
                        'I split the housing into two halves with locating pins to reduce support material, and cut windows into the side walls so the gears are visible. I dried the filament before printing, grouped the parts onto plates by color and type so one failed print wouldn\'t take out several parts, and printed the shafts standing up to keep them round. The parts needed only a razor blade to clean up, with no sanding or reprints.',
                        'Assembled with M4 screws, the prototype turns by hand through both gear stages: 111 turns of the input for every 44 turns of the output.',
                    ],
                    figures: [
                        {
                            src: gearboxSplitHousing,
                            caption: 'The housing split into two halves for printing, with windows to show the gears.',
                        },
                    ],
                },
            ],
        },
    },
    {
        slug: 'quizapp',
        title: 'QuizApp',
        summary:
            'Built a desktop and web app on the idea that learning happens best by applying skills through real practice. Users create exam-style quizzes with a custom Claude skill, take them in the app, then export their attempts back to Claude or ChatGPT to get feedback and tailor their next round of practice. Built with Electron, React, TypeScript, and Tailwind CSS.',
        images: [quizAppQuestion, quizAppLibrary, quizAppReview],
        links: [
            { label: 'Try it on the web', href: 'https://hondo-reilly.github.io/QuizApp/' },
            { label: 'GitHub', href: 'https://github.com/Hondo-Reilly/QuizApp' },
        ],
    },
    {
        slug: 'standard-robot',
        title: 'Standard Robot',
        summary:
            'Worked on a multidisciplinary student team to design, manufacture, and assemble a Standard-class competition robot for the RoboMaster program. Led the suspension system design and collaborated with electrical and software teammates. Delivered an operational robot that competed at RoboMaster events in the United States and China.',
        images: [standardReal, standardCad, standardSuspension],
    },
];

export function findProject(slug: string | undefined) {
    return projects.find((project) => project.slug === slug);
}
