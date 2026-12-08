#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("rec.in");

long long fact(int n)                   // n! = n * (n-1)!, 0! = 1
{
    if (n == 0) return 1;               // cazul de baza
    return n * fact(n - 1);
}

int fib(int n)                          // F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2)
{
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

int nrcifre(long long n)
{
    if (n < 10) return 1;
    return 1 + nrcifre(n / 10);
}

int sumacifre(long long n)
{
    if (n == 0) return 0;
    return n % 10 + sumacifre(n / 10);
}

long long oglindit(long long n, long long r)    // r = oglinditul cifrelor deja scoase
{
    if (n == 0) return r;
    return oglindit(n / 10, r * 10 + n % 10);
}

long long cmmdc(long long a, long long b)       // algoritmul lui Euclid
{
    if (b == 0) return a;
    return cmmdc(b, a % b);
}

int main()
{
    int n;
    long long a, b;
    fin >> n >> a >> b;                 // n <= 20, a, b >= 0, nu ambele 0
    cout << "factorial: " << fact(n) << "\n";
    cout << "fibonacci: " << fib(n) << "\n";
    cout << "cifre: " << nrcifre(a) << " suma: " << sumacifre(a) << " oglindit: " << oglindit(a, 0) << "\n";
    cout << "cmmdc: " << cmmdc(a, b) << "\n";
    return 0;
}
