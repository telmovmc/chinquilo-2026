<template>
  <header class="header">
    <t-brand />

    <nav class="navbar">
      <router-link to="/">Dashboard</router-link>
      <router-link to="/players">Players</router-link>
      <router-link to="/games">Games</router-link>
      <router-link to="/prizes">Prizes</router-link>
    </nav>

    <t-profile />
  </header>
  <div class="content">
    <router-view></router-view>
  </div>
</template>

<script setup lang="ts">
import { TBrand, TProfile } from '@/components'
</script>
