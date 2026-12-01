<script setup lang="ts">
defineProps<{ open: boolean; loading?: boolean }>();

const emit = defineEmits<{
  (e: 'confirm'): void;
  (e: 'cancel'): void;
  (e: 'update:open', value: boolean): void;
}>();

function onConfirm(): void {
  emit('confirm');
  emit('update:open', false);
}

function onCancel(): void {
  emit('cancel');
  emit('update:open', false);
}
</script>

<template>
  <div v-if="open" class="modal-overlay" role="dialog" aria-modal="true">
    <div class="modal">
      <p>Are you sure?</p>
      <div class="modal-actions">
        <button type="button" :disabled="loading" @click="onCancel">Cancel</button>
        <button type="button" :disabled="loading" @click="onConfirm">
          {{ loading ? 'Deleting...' : 'Confirm' }}
        </button>
      </div>
    </div>
  </div>
</template>
