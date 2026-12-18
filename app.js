"use strict";

const status = document.querySelector("#status");
const results = document.querySelector("#results");

const wordPattern = /[a-záéíóúüñ]+/g;
const vowelPattern = /[aeiouáéíóúü]/g;
const consonantPattern = /[bcdfghjklmnñpqrstvwxyz]/g;
const characterWords = ["lázaro", "ciego", "clérigo", "arcipreste"];
const phrasePattern = /(^|[^a-záéíóúüñ])mi[ \r\n]+mujer(?=$|[^a-záéíóúüñ])/g;

function countMatches(text, pattern) {
  return Array.from(text.matchAll(pattern)).length;
}

function analyze(text) {
  const normalizedText = text.toLocaleLowerCase("es");
  const words = normalizedText.match(wordPattern) ?? [];
  const countsByWord = new Map(
    characterWords.map((word) => [word, words.filter((token) => token === word).length])
  );

  return [
    words.length,
    countMatches(normalizedText, vowelPattern),
    countMatches(normalizedText, consonantPattern),
    ...characterWords.map((word) => countsByWord.get(word)),
    countMatches(normalizedText, phrasePattern)
  ];
}

async function loadAndAnalyze() {
  try {
    const response = await fetch("lazarillo_limpio.txt");
    if (!response.ok) {
      throw new Error(`No se pudo cargar el texto (HTTP ${response.status}).`);
    }

    const text = await response.text();
    const counts = analyze(text);

    results.querySelectorAll(".count").forEach((cell, index) => {
      cell.textContent = counts[index].toLocaleString("es");
    });
    status.textContent = "Análisis completado.";
  } catch (error) {
    status.classList.add("error");
    status.textContent = error instanceof Error
      ? `Error al analizar el texto: ${error.message}`
      : "Error al analizar el texto.";
  }
}

loadAndAnalyze();
