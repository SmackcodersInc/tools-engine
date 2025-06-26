// Make sure global.d.ts declares window.smack_tools_engine_object

export const ajaxUrl =
    window.smack_tools_engine_object?.url ?? "/wp-admin/admin-ajax.php";

export const nonce =
    window.smack_tools_engine_object?.nonce ?? "";

export const imagePath =
    window.smack_tools_engine_object?.imagePath ?? "";
