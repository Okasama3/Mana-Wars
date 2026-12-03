# Visual design notes

## Approved baseline — v0.0.15

The 2048 × 1332 battlefield's kingdom name readability is approved. Preserve the current name scaling (120% of v0.0.13, territory-share dependent), independent infantry-number sizing, bounded zoom response, and overlap prevention.

## Future 4K migration

When moving to 4K maps, recalibrate world-to-screen label scaling against the approved 2K baseline. Preserve perceived on-screen text size at equivalent viewport size and zoom; scale canvas-space dimensions according to resolution and CSS viewport ratio, rather than blindly doubling screen font sizes. Verify small and dominant kingdoms at multiple zoom levels, including infantry numbers and overlapping labels. Do not change the current 2K implementation solely for this future requirement.
