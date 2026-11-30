import "htmx.org";

import Alpine from "alpinejs";
import focus from "@alpinejs/focus";

// Register Alpine plugins
Alpine.plugin(focus);

// Expose Alpine globally
window.Alpine = Alpine;

// Start Alpine
Alpine.start();

