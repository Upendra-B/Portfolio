/* ============================================================
   exercises.js — everything you might want to edit lives here.

   VIDEO NAMES
   Each exercise has `video:` = the exact file name in the R2 bucket.
   Capital letters and spaces matter. Names marked  // ✓  were seen in
   the bucket; the others follow the same pattern and may need fixing.
   If a video won't load, the page shows the file name it looked for.

   TYPES
   mode: "reps"      sets × reps          (tap counter)
         "time"      sets × seconds       (countdown)
         "distance"  sets × metres        (tick when done)
   perSide: true     do left, 15 s switch countdown, then right
   holdPerRep: 5     each rep has a 5 s hold timer
   parts: [...]      run several pieces back to back each set
   levels: [...]     pick a level; each level has its own prescription
   ============================================================ */

window.LBA = {
  videoBase: "https://media.upendrabhandari.com.np/",
  restSeconds: 60,     // rest between sets
  switchSeconds: 15,   // countdown when changing sides

  days: [
    {
      id: "flow",
      name: "Flow Day",
      exercises: [
        {
          id: "sled",
          name: "Sled Warm Up",
          video: "Sled Warm Up Guide Low Back Ability.mp4", // ✓
          targets: ["Arch of foot", "Calves", "Quads", "Glutes"],
          mode: "distance", sets: 1, distance: 10,
          instructions: [
            "Start with just BACKWARDS sled for the first few sessions. Gradually progress to include Sled PUSH/PULL COMBO up to 2x/week. Sled PUSH involves gentle spinal compression that we want to slowly build tolerance to.",
            "If a sled isn’t available, walk backward on a treadmill (turned off) or simply practice walking backward. Pay attention to your footing to avoid injury."
          ],
          purpose: "The Sled is a complete lower body exercise that is very low back friendly. The Sled PUSH is a great middle step back to traditional lifts like back squat — training the legs with tolerable spinal compression. The sled PUSH has been a great relief tool for many people during a flare up (take it slow).",
          prerequisites: "Bodyweight Backwards Walk"
        },
        {
          id: "tibialis",
          name: "Tibialis Raise",
          video: "Tibialis Raise Guide Low Back Ability.mp4", // ✓
          targets: ["Tibialis anterior"],
          mode: "reps", sets: 2, reps: 25,
          instructions: [
            "Stand upright, or with a slight bend at the hips for more ease. Begin with the hips against a wall and the heels about 12 inches away from the wall. Lift your toes up and towards your shins, engaging the muscles of the anterior lower leg."
          ],
          purpose: "“Ground-Up” rebalancing begins at the first common weak link: the FRONT of the ankle. Weakness can often be seen after prolonged nerve pain, sometimes even presenting as foot drop. Building strength in the ankles & lower legs is the first step in finding pain-free evidence. Weak ankles leave the knees vulnerable, which can affect true low back training.",
          prerequisites: "None"
        },
        {
          id: "deep-calf",
          name: "Deep Calf Raise",
          video: "Deep Calf Raise Guide Low Back Ability.mp4",
          targets: ["Soleus (deep calf)"],
          mode: "reps", sets: 2, reps: 25,
          instructions: [
            "Stand an arm’s length from a wall and place your hands ahead. Keeping the heels on the ground, bend the knees, pushing them as far over the toes as you can while maintaining heel contact. Lock this position. From here, lift onto the toes and perform a calf raise, maintaining the knee-over-toe position."
          ],
          purpose: "Applying strength through length to the soleus (lower calf) begins a cascade of engagement and protection that travels up the posterior leg. Opening here allows for more length to eventually be experienced in the hamstrings.",
          prerequisites: "Backwards Walking",
          goal: "Single leg × 25 reps"
        },
        {
          id: "reverse-step-up",
          name: "Reverse Step Up",
          video: "Reverse Step Up Guide Low Back Ability.mp4",
          targets: ["Quadriceps (VMO)"],
          mode: "reps", sets: 2, reps: 25, perSide: true,
          instructions: [
            "Stand upright and extend one leg out in front of you about 6 inches off the ground. Keep this leg entirely straight. With the standing leg, bend at the knee, pushing the hips forward until the heel of the elevated leg taps the ground. Pause for 1 second, then straighten to standing."
          ],
          purpose: "Builds the Vastus Medialis Oblique (VMO), which is incredibly protective of the knee. Knee resilience here gives better access to more back-specific steps of the flow, such as the Full Range Split Squat.",
          prerequisites: "Deep Calf Raise",
          goal: "25 reps @ 12 inches"
        },
        {
          id: "split-squat",
          name: "Full Range Split Squat",
          video: "Full Range Split Squats Guide Low Back Ability.mp4",
          targets: ["Psoas major (back leg)", "Quadriceps", "Glute maximus", "Soleus (front leg)"],
          mode: "reps", sets: 2, reps: 10, perSide: true,
          instructions: [
            "Begin with an elevated front foot, feet hip width apart. Lower slowly, keeping the torso upright and the back leg as straight as possible. Only lower to your current level of knee flexion and pain-free ability. Push through the front foot to return to the start."
          ],
          purpose: "Works up the legs to address the psoas, the deeper hip flexor. Strength through length in the deep hip flexor directly affects the forces that pull forward on the spine and where the spine’s resting position lies. Too tight a psoas can contribute to anterior pelvic tilt.",
          prerequisites: "Reverse Step Up",
          goal: "Active straight back leg"
        },
        {
          id: "external-rotation",
          name: "External Rotation",
          video: "External Rotation Guide Low Back Ability.mp4",
          targets: ["Teres minor", "Infraspinatus"],
          mode: "reps", sets: 1, reps: 15, perSide: true,
          instructions: [
            "Begin with a light dumbbell or just the bodyweight of the arm. Slowly lower the forearm until the wrist dips below the level of the elbow. Full range is forearm AT or BELOW parallel to the ground — but only lower as far as you currently feel safe. Using the rotational muscles of the shoulder, lift back up to the start."
          ],
          purpose: "Brings immediate blood flow and stability to the shoulder joint, so the upper-back steps of the flow can be accessed with more confidence and range of motion.",
          prerequisites: "Active Hang",
          goal: "Full range pain-free reps"
        },
        {
          id: "pullover",
          name: "Pullover",
          video: "Pullover Guide Low Back Ability.mp4",
          mode: "reps", sets: 2, reps: 15,
          instructions: [
            "Lie on a bench at shoulder-blade level, holding a dumbbell with both hands. Arms extended at eye level, elbows as straight as possible throughout. Lower the weight behind your head and pull it back up to the start."
          ],
          purpose: "Regaining thoracic extension is key for supporting the entire spine. Opening and strengthening the upper back, shoulders and chest supports a better posture for the lower back. What occurs in the vertebrae above, the lower vertebrae follow.",
          prerequisites: "Active Hang",
          goal: "Hands below shoulders"
        },
        {
          id: "trap3",
          name: "Trap 3 Raise",
          video: "Trap 3 Raise Guide Low Back Ability.mp4",
          targets: ["Trapezius (lower)"],
          mode: "reps", sets: 2, reps: 10,
          instructions: [
            "Take the knees wide, hinge forward slightly at the hips, and raise your arms up to form a Y shape with your thumbs pointing behind you.",
            "Next progression: lean your chest onto an incline bench with feet on the ground. Engage slight extension of the lower back. Raise your arms, holding light dumbbells if you can, into a Y with thumbs pointing behind you."
          ],
          purpose: "Establishes engagement of the (highly neglected) lower trap 3 muscles and isometric engagement of the spinal erectors. Gentle, healing blood flow is brought to the area — subtle, yet powerful.",
          prerequisites: "Pullover",
          goal: "Full engagement of low traps"
        },
        {
          id: "back-ext",
          name: "Back Extensions",
          video: "Back Extensions Guide Low Back Ability.mp4",
          targets: ["Spinal erectors", "Intraspinal muscles"],
          levels: [
            { name: "Level 1 · Iso Hold", mode: "time", sets: 1, seconds: 30, adjustable: true, goalSeconds: 120,
              note: "Goal: a 2 min double-leg isometric hold — don’t start there! Begin with ~30 s with support and check next-day symptoms. Do at least 10 sessions at a time before adding a little more. Staying at Level 1 for 2 months is completely okay. Find the pad height you can hold with clean form." },
            { name: "Level 2 · Single Leg Iso", mode: "time", sets: 1, seconds: 60, perSide: true,
              note: "1 min single-leg isometric hold per side. Add once the 2 min hold feels solid — teaches each side to carry load without the other helping." },
            { name: "Level 3 · Assisted Hinge", mode: "reps", sets: 1, reps: 15,
              note: "Half-range reps, no flexion yet. Hinge at the hips, keep the spine locked, hands lightly on the handles or frame. Goal: 10–15 smooth reps without irritation." },
            { name: "Level 4 · Full Range", mode: "reps", sets: 1, reps: 30,
              note: "Up to 30 full-range bodyweight reps. Use your hands to control the lowering into flexion, then extend back up. Begin with 3–5 reps; if the next day feels ok, add on." },
            { name: "Level 5 · Single Leg Reps", mode: "reps", sets: 1, reps: 20, perSide: true,
              note: "Up to 20 full-range single-leg bodyweight reps per side." },
            { name: "Level 6 · Weighted", mode: "reps", sets: 1, reps: 12,
              note: "Begin loading double-leg reps with dumbbells." }
          ],
          instructions: [
            "No matter what you were capable of previously, begin at Level 1. This is where you learn the gap between muscular ability and tissue tolerance.",
            "Begin at Level 1 with a high pad, using assistance. Start with just 30 seconds and progress until 2 minutes is achieved. Aim for at least 3 consecutive weeks without ANY increased pain or discomfort during or after the session before moving on.",
            "The key is not the steps themselves but progressing only when next-day symptoms stay stable. With every level it’s okay to regress slightly by adding assistance back in."
          ],
          purpose: "Direct spine stimulus that provides new EVIDENCE: pain-free circulation and pain-free contraction to teach the muscles it’s okay to fire and NOT spasm — a retuning of the gamma motor neurons after chronic pain. This IS a long game. Enjoy every step.",
          prerequisites: "Trap 3 Raise",
          goal: "All levels unlocked without pain or flare up"
        },
        {
          id: "hip-flexor-kick",
          name: "Hip Flexor Kick Out",
          video: "Hip Flexor Kick Out Guide Low Back Ability.mp4",
          mode: "reps", sets: 2, reps: 5, perSide: true, holdPerRep: 5,
          instructions: [
            "Stand next to a wall for support. Engage the core, lift the knee only as high as you can, straighten the leg, hold for 5 seconds and lower. Don’t compensate by rounding the low back.",
            "If you can’t keep the low back straight, regress: skip straightening the leg and do bent-knee hip flexor raises, still holding 5 seconds."
          ],
          purpose: "Strengthens the hip flexors (psoas), which are typically tight and weak — easing tension in the low back, building new ranges of motion and opening the hips.",
          goal: "2 sets of 5 reps with 5 s holds, each leg"
        },
        {
          id: "side-bend",
          name: "Side Bend",
          video: "Side Bend Guide Low Back Ability.mp4",
          mode: "reps", sets: 2, reps: 12, perSide: true,
          instructions: [
            "Stand tall, feet hip width apart. Take a slight step back so your back toe lines up with your front heel. Hold a light dumbbell on the same side as your front leg; the other hand goes behind the head.",
            "Slide the dumbbell down the leg (along the IT band) while reaching up with the elbow of the hand behind the head. Start with a small, gentle range and add an inch or two as trust builds. Don’t lean forward or back — only lower sideways."
          ],
          purpose: "Addresses lateral flexion. The quadratus lumborum (QL) attaches to each lumbar vertebra and the hip; side-to-side differences, hip shifts and lumbar pain can often be traced to QL imbalances."
        }
      ]
    },
    {
      id: "mobility",
      name: "Mobility Flow",
      exercises: [
        {
          id: "couch",
          name: "Couch Stretch",
          video: "Couch Stretch Guide Low Back Ability.mp4", // ✓
          targets: ["Rectus femoris (quad)"],
          mode: "time", sets: 2, seconds: 60, perSide: true,
          instructions: [
            "Kneel with your front foot on the ground and your back knee against a couch or wall. Slowly lift the torso until upright and you feel a stretch in the hip flexor and thigh."
          ],
          purpose: "Addresses the hip flexors and quads, which get tight from things like prolonged sitting. Length here ties directly into the health and ability of the low back."
        },
        {
          id: "fire-hydrants",
          name: "Fire Hydrants",
          video: "Fire Hydrants.mp4", // ✓
          targets: ["Glute medius", "Glute minimus", "TFL"],
          mode: "reps", sets: 1, perSide: true,
          parts: [ { label: "Clockwise", reps: 10 }, { label: "Counter-clockwise", reps: 10 } ],
          instructions: [
            "On hands and knees, lift one knee out to the side and draw slow, controlled circles: as far back as you can, as high as you can, and down. 10 clockwise, then 10 counter-clockwise, then switch sides. Your body should barely move.",
            "If you feel a click, don’t grind through it — stop short and cut the range, or go up to that point and reverse out."
          ],
          purpose: "Gets the ball-and-socket hip joint gliding through its full circle. A good warm up that also burns out the outer hip and stimulates the tissue around the labrum. Keeping the torso still makes it core stabilisation too."
        },
        {
          id: "hip-abduction",
          name: "Hip Abduction",
          video: "Hip Abduction Guide Low Back Ability.mp4", // ✓
          targets: ["Glute medius", "Glute minimus", "TFL"],
          mode: "reps", sets: 1, reps: 10, perSide: true,
          instructions: [
            "On hands and knees, lift your bent knee out to the side, like a fire hydrant kick out, and lower with control. 10 reps, then switch sides. Try not to move your body. Push away with the planted knee."
          ],
          purpose: "Straight after Fire Hydrants the outer hip is already burning — this keeps it working, like the abductor machine using nothing but the floor."
        },
        {
          id: "ninety-ninety",
          name: "90/90 Rotation",
          video: "90-90 Rotation Guide Low Back Ability.mp4", // ✓
          targets: ["Glute medius", "Glute minimus", "TFL"],
          mode: "reps", sets: 1, reps: 10, perSide: true,
          instructions: [
            "Sit in 90/90: both knees bent to 90°, one leg in front and one out to the side, hands on the floor behind you. Pick up the heel of the back leg, rotate it inward and try to tap your heels together. Return to start. 10 reps, then switch sides.",
            "Long-term goal: no hands, without overly contorting your spine."
          ],
          purpose: "Works the outer hip through rotation and helps keep the hip joint lubricated."
        },
        {
          id: "outer-hip-dropset",
          name: "Outer Hip Dropset",
          video: "Outer Hip Dropset Guide Low Back Ability.mp4", // ✓
          targets: ["Glute minimus", "Glute medius", "Piriformis", "TFL"],
          mode: "time", sets: 1, perSide: true,
          parts: [
            { label: "Internal rotation", seconds: 30 },
            { label: "Lifted knee & foot", seconds: 30 },
            { label: "Kickout", seconds: 30 }
          ],
          instructions: [
            "Three steps, 30 seconds each, back to back: internal rotation, then lifted knee and foot, then kickout. Then switch sides."
          ],
          purpose: "Targets the outer hip and glutes, which often get sensitive and tight with chronic low back pain. Re-establishing engagement eases low back tension, addresses lateral imbalance at the pelvis and supports reducing sciatica over time."
        },
        {
          id: "pigeon",
          name: "Pigeon Strength",
          video: "Pigeon Strength Guide Low Back Ability.mp4", // ✓
          targets: ["Piriformis", "Outer glutes"],
          mode: "reps", sets: 1, reps: 20, perSide: true,
          instructions: [
            "Pin the knee at about 45° on an incline bench, back leg straight. Lift the body by pushing the knee into the bench. This is long-range STRENGTH, not passive stretching.",
            "To regress, increase the incline. You should be able to stay hands-free at the correct height."
          ],
          purpose: "Targets the outer glutes including the piriformis, which sits right on top of the sciatic nerve — making persistent nerve symptoms less likely."
        },
        {
          id: "deep-squat",
          name: "Deep Squat",
          video: "Deep Squats Guide Low Back Ability.mp4", // ✓
          targets: ["Quadriceps", "Glute maximus", "Hamstrings", "Ankles"],
          mode: "time", sets: 2, seconds: 120,
          instructions: [
            "Stand with feet hip width apart and lower into a squat. Keep the back straight and the knees over the toes. Push through the heels to return to standing."
          ],
          purpose: "Builds strength and stability in the lower body."
        },
        {
          id: "butterfly",
          name: "Loaded Butterfly",
          video: "Loaded Butterfly Guide Low Back Ability.mp4",
          mode: "time", sets: 2, seconds: 60,
          instructions: [
            "Sit with the soles of your feet together and knees bent. Press the knees toward the ground with your hands or dumbbells, then lift the knees back up to contract the inner thigh and groin. Stay upright.",
            "If you feel any pulling or compensation in the low back, raise your seat on a yoga block, folded mat or bumper plates."
          ],
          purpose: "Lets you feel the connection between hips and back — strength through length for the inner thigh and hip, without pushing the back into a rounded position."
        },
        {
          id: "active-hang",
          name: "Active Hang",
          video: "Active Hangs Guide Low Back Ability.mp4",
          mode: "time", sets: 1, seconds: 60,
          instructions: [
            "Hang from a bar with both hands. Engage the abs and keep the shoulders relaxed. Keep the core engaged — the goal is NOT spinal decompression, but separation at the shoulder joint for gradual remodelling over time."
          ],
          purpose: "Stretches the upper body to balance all the strengthening work, and trains grip strength — one of the best indicators of longevity."
        }
      ]
    }
  ]
};
