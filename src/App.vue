<script setup lang="ts">
import { OpenInNewIconButton, RegisterOrSaveButton } from './components/buttons/Button';
import ButtonBase from './components/buttons/ButtonBase.vue';

const sleep1sec = async () => { await new Promise((resolve) => setTimeout(resolve, 1000)) };
</script>

<template>
  <VApp>
    <VMain>
      <VContainer class="d-flex flex-column gr-4">
        <ButtonBase
          text="非同期コールバック"
          @click-async="sleep1sec"
        />

        <ButtonBase text="prepend スロット">
          <template #prepend><VIcon>mdi-web</VIcon></template>
        </ButtonBase>

        <ButtonBase text="append スロット">
          <template #append><VIcon>mdi-web</VIcon></template>
        </ButtonBase>

        <ButtonBase text="loader スロット" loading>
          <template #loader>loading...</template>
        </ButtonBase>

        <OpenInNewIconButton href="https://example.com" />

        <RegisterOrSaveButton :register="true" />

        <RegisterOrSaveButton :register="false" />
      </VContainer>
    </VMain>
  </VApp>
</template>
