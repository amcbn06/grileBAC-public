#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("rec.in");
int mutari, apeluri, N;

void hanoi(int n, char de, char pe, char aux)   // muta n discuri de pe tija "de" pe tija "pe"
{
    if (n == 0) return;
    hanoi(n - 1, de, aux, pe);          // n-1 discuri pe tija auxiliara
    mutari++;
    if (N <= 4) cout << "disc " << n << ": " << de << "->" << pe << "\n";
    hanoi(n - 1, aux, pe, de);          // n-1 discuri peste discul n
}

int fib(int n)
{
    apeluri++;                          // numaram fiecare apel
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

int main()
{
    int n;
    fin >> n;                           // 1 <= n <= 15; mutarile se afiseaza doar pentru n <= 4
    N = n;
    hanoi(n, 'A', 'C', 'B');
    cout << "mutari: " << mutari << "\n";
    fib(n);
    cout << "apeluri fib: " << apeluri << "\n";
    return 0;
}
