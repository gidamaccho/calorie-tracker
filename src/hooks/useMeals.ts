import { useState, useEffect } from 'react';
import type { Meal } from '../types';

type DayMeals = { dateKey: string; meals: Meal[] };

// toISOString() は UTC のため、日本では朝9時まで前日扱いになる。端末の日付を使う。
const getTodayKey = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
};

const loadMeals = (dateKey: string): Meal[] => {
  try {
    const raw = localStorage.getItem(`meals-${dateKey}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const loadToday = (): DayMeals => {
  const dateKey = getTodayKey();
  return { dateKey, meals: loadMeals(dateKey) };
};

// 日付が変わっていたら、その日の記録に切り替える
const syncToday = (prev: DayMeals): DayMeals =>
  prev.dateKey === getTodayKey() ? prev : loadToday();

export const useMeals = () => {
  const [{ dateKey, meals }, setDay] = useState<DayMeals>(loadToday);

  useEffect(() => {
    localStorage.setItem(`meals-${dateKey}`, JSON.stringify(meals));
  }, [dateKey, meals]);

  useEffect(() => {
    const refresh = () => setDay(syncToday);
    const timer = setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const addMeal = (name: string, calories: number) => {
    const meal: Meal = { id: crypto.randomUUID(), name, calories, time: new Date().toISOString() };
    setDay(prev => {
      const today = syncToday(prev);
      return { ...today, meals: [...today.meals, meal] };
    });
  };

  const deleteMeal = (id: string) => {
    setDay(prev => ({ ...prev, meals: prev.meals.filter(m => m.id !== id) }));
  };

  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);

  return { meals, addMeal, deleteMeal, totalCalories };
};
