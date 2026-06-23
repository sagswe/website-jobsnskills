---
title: "Python Decorators Demystified: From Basics to Advanced Patterns"
date: "2026-05-12"
author: "Team JobsNSkills"
excerpt: "Master Python decorators with real-world examples — from simple function wrappers to class-based decorators, parameterized decorators, and common production patterns."
tags: ["python", "advanced", "programming"]
featuredImage: "/blog/decorators-python.svg"
readingTime: 6
---

Decorators are one of Python's most powerful features. They let you modify or enhance functions and classes without changing their source code. If you've ever used `@app.route()` in Flask or `@property` in a class, you've used decorators.

## What is a Decorator?

At its simplest, a decorator is a function that takes another function and extends its behavior:

```python
def my_decorator(func):
    def wrapper():
        print("Something is happening before the function runs")
        func()
        print("Something is happening after the function runs")
    return wrapper


@my_decorator
def say_hello():
    print("Hello!")


say_hello()
# Output:
# Something is happening before the function runs
# Hello!
# Something is happening after the function runs
```

The `@my_decorator` syntax is equivalent to `say_hello = my_decorator(say_hello)`.

## Real-World Example: Timing Functions

A practical decorator for measuring execution time:

```python
import time
from functools import wraps


def timer(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        end = time.perf_counter()
        print(f"{func.__name__} took {end - start:.4f}s")
        return result
    return wrapper


@timer
def slow_function():
    time.sleep(0.5)
    return "Done"


result = slow_function()
# Output: slow_function took 0.5003s
```

> **Why `@wraps(func)`?** — It preserves the original function's metadata (name, docstring, annotations). Always use it when writing decorators.

## Parameterized Decorators

Sometimes you want to pass arguments to your decorator:

```python
def repeat(times: int = 2):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator


@repeat(times=3)
def greet(name: str):
    print(f"Hello, {name}!")


greet("Alice")
# Hello, Alice!
# Hello, Alice!
# Hello, Alice!
```

## Common Production Patterns

### 1. Retry on Failure

```python
import random
from functools import wraps


def retry(max_attempts=3, delay=1):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    if attempt == max_attempts:
                        raise
                    print(f"Attempt {attempt} failed: {e}. Retrying...")
                    time.sleep(delay)
            return None
        return wrapper
    return decorator


@retry(max_attempts=3)
def unreliable_api_call():
    if random.random() < 0.7:  # 70% chance of failure
        raise ConnectionError("Network issue")
    return "Success!"
```

### 2. Logging & Monitoring

```python
import logging

logger = logging.getLogger(__name__)


def log_calls(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        logger.info(f"Calling {func.__name__} with args={args}, kwargs={kwargs}")
        try:
            result = func(*args, **kwargs)
            logger.info(f"{func.__name__} returned: {result}")
            return result
        except Exception as e:
            logger.error(f"{func.__name__} raised: {e}")
            raise
    return wrapper
```

### 3. Cache/Memoization

```python
from functools import wraps


def cache(func):
    memo = {}
    @wraps(func)
    def wrapper(*args):
        if args in memo:
            print(f"Cache hit for {args}")
            return memo[args]
        result = func(*args)
        memo[args] = result
        print(f"Cached result for {args}")
        return result
    return wrapper


@cache
def fibonacci(n: int) -> int:
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)
```

## Class-Based Decorators

For more complex state, use a class:

```python
class CountCalls:
    def __init__(self, func):
        self.func = func
        self.count = 0

    def __call__(self, *args, **kwargs):
        self.count += 1
        print(f"Call {self.count} of {self.func.__name__}")
        return self.func(*args, **kwargs)


@CountCalls
def say_hello():
    print("Hello!")


say_hello()  # Call 1 of say_hello
say_hello()  # Call 2 of say_hello
print(f"Called {say_hello.count} times")  # Called 2 times
```

## Decorator Stacking

You can apply multiple decorators — they apply bottom-up:

```python
@timer
@log_calls
@retry(max_attempts=2)
def fetch_data(url: str):
    response = requests.get(url)
    return response.json()
```

## When NOT to Use Decorators

Decorators are powerful but not always the right tool:

- **Simple transformations** — A regular function might be clearer
- **Performance-critical code** — The wrapper adds overhead
- **When you need to inspect the function** — Decorators can make debugging harder

---

*Master Python and more with our Python for Data & Web course. From decorators to async programming, we cover everything you need to build production applications.*
